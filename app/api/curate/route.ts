import Anthropic from "@anthropic-ai/sdk";
import { SEED_LISTENING, SEED_ARTICLES, SEED_WEEKLY } from "@/app/lib/constants";

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + 86_400_000 });
    return false;
  }
  entry.count++;
  return entry.count > 10;
}

export async function POST(request: Request) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return Response.json({ error: "API key not configured" }, { status: 503 });
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) {
    return Response.json({ error: "Too many requests" }, { status: 429 });
  }

  try {
    const { interests, level, recentIds, dayOfWeek } = await request.json();

    const anthropic = new Anthropic({ apiKey });

    const listeningDB = SEED_LISTENING.map((m) => ({
      id: m.id,
      title: m.title,
      difficulty: m.difficulty,
      tags: m.tags,
      note: m.note,
    }));

    const articleDB = SEED_ARTICLES.map((m) => ({
      id: m.id,
      title: m.title,
      difficulty: m.difficulty,
      tags: m.tags,
      note: m.note,
    }));

    const weeklyDB = SEED_WEEKLY.map((m) => ({
      id: m.id,
      title: m.title,
      tags: m.tags,
      note: m.note,
    }));

    const systemPrompt = `You are a daily English learning content curator for a Japanese user.
Select materials from the provided databases and generate a personalized speaking prompt.

LISTENING DATABASE:
${JSON.stringify(listeningDB)}

ARTICLE DATABASE:
${JSON.stringify(articleDB)}

WEEKLY DATABASE:
${JSON.stringify(weeklyDB)}

RULES:
- Select the best match for the user's interests and level from the databases above
- Avoid IDs in the "recentIds" list
- For beginner: prefer "easy" difficulty. For advanced: prefer "medium"/"hard"
- Generate a unique, personal speaking prompt in Japanese related to the user's interests
- The prompt should be specific and fun, not generic
- ${dayOfWeek === 0 ? 'Include a "weeklyId" field selecting from the WEEKLY DATABASE' : 'Set "weeklyId" to null'}

OUTPUT FORMAT (strict JSON only, no markdown fences):
{
  "listeningId": "id from listening database",
  "articleId": "id from article database",
  "weeklyId": "id from weekly database" or null,
  "prompt": "Speaking prompt in Japanese",
  "listeningNote": "Personalized note in Japanese explaining why this was chosen for the user",
  "articleNote": "Personalized note in Japanese explaining why this was chosen"
}`;

    const userMessage = `User interests: ${interests.join(", ")}
Level: ${level}
Recently used IDs to avoid: ${recentIds?.join(", ") || "none"}
Today: ${new Date().toISOString().split("T")[0]}`;

    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 512,
      system: systemPrompt,
      messages: [{ role: "user", content: userMessage }],
    });

    const text =
      response.content[0].type === "text" ? response.content[0].text : "";
    const parsed = JSON.parse(text);

    const listening =
      SEED_LISTENING.find((m) => m.id === parsed.listeningId) ||
      SEED_LISTENING[0];
    const article =
      SEED_ARTICLES.find((m) => m.id === parsed.articleId) || SEED_ARTICLES[0];
    const weekly = parsed.weeklyId
      ? SEED_WEEKLY.find((m) => m.id === parsed.weeklyId) || null
      : null;

    const curation = {
      date: new Date().toISOString().split("T")[0],
      profileHash: "",
      listening: {
        ...listening,
        note: parsed.listeningNote || listening.note,
      },
      vocabSource: {
        ...article,
        note: parsed.articleNote || article.note,
      },
      prompt: parsed.prompt,
      weekly,
      generatedAt: new Date().toISOString() + "-ai",
    };

    return Response.json(curation);
  } catch (error) {
    console.error("Curation API error:", error);
    return Response.json(
      { error: "Failed to generate curation" },
      { status: 500 },
    );
  }
}
