import type { CuratedMaterial } from "@/app/types/curation";

export const INTEREST_CATEGORIES = [
  { id: "tech", label: "テクノロジー", emoji: "💻" },
  { id: "philosophy", label: "哲学", emoji: "🤔" },
  { id: "science", label: "科学", emoji: "🔬" },
  { id: "culture", label: "文化・社会", emoji: "🌍" },
  { id: "design", label: "デザイン", emoji: "🎨" },
  { id: "business", label: "ビジネス", emoji: "📊" },
  { id: "psychology", label: "心理学", emoji: "🧠" },
  { id: "history", label: "歴史", emoji: "📜" },
  { id: "health", label: "健康・運動", emoji: "🏃" },
  { id: "economics", label: "経済", emoji: "📈" },
  { id: "art", label: "アート・音楽", emoji: "🎵" },
  { id: "environment", label: "環境・自然", emoji: "🌿" },
] as const;

export const LEVELS = [
  {
    id: "beginner" as const,
    label: "Beginner",
    description: "字幕なしだとほぼ無理。ゆっくりクリアな発音なら少し聞き取れる",
    icon: "🌱",
  },
  {
    id: "intermediate" as const,
    label: "Intermediate",
    description:
      "きれいな発音ならだいたいわかる。崩れた英語やスラングは厳しい",
    icon: "🌿",
  },
  {
    id: "advanced" as const,
    label: "Advanced",
    description: "日常会話OK。ニュースや技術トークもだいたい理解できる",
    icon: "🌳",
  },
] as const;

export const SEED_LISTENING: CuratedMaterial[] = [
  {
    id: "zuck-commencement",
    type: "youtube",
    title: "ザッカーバーグ ハーバード卒業演説",
    url: "https://www.youtube.com/watch?v=BmYv8XGl-YU",
    scriptUrl:
      "https://sincerespeech.com/mark-zuckerberg-commencement-speech-transcript/",
    duration: "33:09",
    note: "聴き慣れてる素材。聞き取れない箇所の答え合わせに最適",
    difficulty: "medium",
    tags: ["tech", "business"],
  },
  {
    id: "jobs-stanford",
    type: "youtube",
    title: "スティーブ・ジョブズ Stanford演説",
    url: "https://www.youtube.com/watch?v=UF8uR6Z6KLc",
    scriptUrl:
      "https://sincerespeech.com/steve-jobs-stanford-commencement-speech/",
    duration: "15:05",
    note: "比較的ゆっくり・クリア。世界観にも刺さる内容",
    difficulty: "easy",
    tags: ["tech", "philosophy"],
  },
  {
    id: "ted-procrastination",
    type: "ted",
    title: "TED: 先延ばしの心理学 — Tim Urban",
    url: "https://www.youtube.com/watch?v=arj7oStGLkU",
    scriptUrl:
      "https://www.ted.com/talks/tim_urban_inside_the_mind_of_a_master_procrastinator/transcript",
    duration: "14:04",
    note: "Tim Urban。面白くて聴きやすい",
    difficulty: "easy",
    tags: ["psychology"],
  },
  {
    id: "ted-grit",
    type: "ted",
    title: "TED: GRITやり抜く力 — Angela Duckworth",
    url: "https://www.youtube.com/watch?v=H14bBuluwB8",
    scriptUrl:
      "https://www.ted.com/talks/angela_lee_duckworth_grit_the_power_of_passion_and_perseverance/transcript",
    duration: "6:12",
    note: "6分で短い。明瞭な発音",
    difficulty: "easy",
    tags: ["psychology", "business"],
  },
  {
    id: "ted-language-thought",
    type: "ted",
    title: "TED: 言語が思考を形作る — Lera Boroditsky",
    url: "https://www.youtube.com/watch?v=RKK7wGAYP6k",
    scriptUrl:
      "https://www.ted.com/talks/lera_boroditsky_how_language_shapes_the_way_we_think/transcript",
    duration: "14:12",
    note: "言語と世界観の話。知的好奇心が刺激される",
    difficulty: "medium",
    tags: ["science", "culture", "philosophy"],
  },
  {
    id: "ted-vulnerability",
    type: "ted",
    title: "TED: 傷つく心の力 — Brené Brown",
    url: "https://www.youtube.com/watch?v=iCvmsMzlF7o",
    scriptUrl:
      "https://www.ted.com/talks/brene_brown_the_power_of_vulnerability/transcript",
    duration: "20:19",
    note: "人間関係・自己受容の話。ゆっくりで聴きやすい",
    difficulty: "easy",
    tags: ["psychology", "culture"],
  },
  {
    id: "ted-schools-kill-creativity",
    type: "ted",
    title: "TED: 学校は創造性を殺す — Ken Robinson",
    url: "https://www.youtube.com/watch?v=iG9CE55wbtY",
    scriptUrl:
      "https://www.ted.com/talks/sir_ken_robinson_do_schools_kill_creativity/transcript",
    duration: "19:24",
    note: "歴代最も再生されたTED Talk。ブリティッシュ英語・ユーモアたっぷり",
    difficulty: "medium",
    tags: ["culture", "art"],
  },
  {
    id: "ted-body-language",
    type: "ted",
    title: "TED: ボディランゲージが自分を変える — Amy Cuddy",
    url: "https://www.youtube.com/watch?v=Ks-_Mh1QhMc",
    scriptUrl:
      "https://www.ted.com/talks/amy_cuddy_your_body_language_may_shape_who_you_are/transcript",
    duration: "21:02",
    note: "科学×心理学。パワーポーズの話。明瞭",
    difficulty: "easy",
    tags: ["psychology", "science"],
  },
  {
    id: "ted-happiness",
    type: "ted",
    title: "TED: 幸福の科学 — Dan Gilbert",
    url: "https://www.youtube.com/watch?v=4q1dgn_C0AU",
    scriptUrl:
      "https://www.ted.com/talks/dan_gilbert_the_surprising_science_of_happiness/transcript",
    duration: "21:16",
    note: "幸福度の研究。知的で面白い",
    difficulty: "medium",
    tags: ["psychology", "science"],
  },
  {
    id: "ted-introvert-power",
    type: "ted",
    title: "TED: 内向的な人の力 — Susan Cain",
    url: "https://www.youtube.com/watch?v=c0KYU2j0TM4",
    scriptUrl:
      "https://www.ted.com/talks/susan_cain_the_power_of_introverts/transcript",
    duration: "19:05",
    note: "内向型の価値を説く。ゆっくり丁寧な話し方",
    difficulty: "easy",
    tags: ["psychology", "culture"],
  },
  {
    id: "ted-math-love",
    type: "ted",
    title: "TED: 恋愛の数学 — Hannah Fry",
    url: "https://www.youtube.com/watch?v=yFVXsjVdvmY",
    scriptUrl:
      "https://www.ted.com/talks/hannah_fry_the_mathematics_of_love/transcript",
    duration: "16:32",
    note: "数学×恋愛。ブリティッシュ英語、ウィットに富む",
    difficulty: "medium",
    tags: ["science", "psychology"],
  },
  {
    id: "ted-ai-danger",
    type: "ted",
    title: "TED: AIが人類最後の発明になる理由 — Sam Harris",
    url: "https://www.youtube.com/watch?v=8nt3edWLgIg",
    scriptUrl:
      "https://www.ted.com/talks/sam_harris_can_we_build_ai_without_losing_control_over_it/transcript",
    duration: "14:28",
    note: "AI脅威論。明瞭・論理的な話し方",
    difficulty: "medium",
    tags: ["tech", "philosophy"],
  },
  {
    id: "ted-sleep",
    type: "ted",
    title: "TED: 睡眠こそ超能力 — Matt Walker",
    url: "https://www.youtube.com/watch?v=5MuIMqhT8DM",
    scriptUrl:
      "https://www.ted.com/talks/matt_walker_sleep_is_your_superpower/transcript",
    duration: "19:18",
    note: "健康×科学。データ多めで面白い",
    difficulty: "easy",
    tags: ["health", "science"],
  },
  {
    id: "ted-attention",
    type: "ted",
    title: "TED: 注意力の未来 — Tristan Harris",
    url: "https://www.youtube.com/watch?v=C74amJRp730",
    scriptUrl:
      "https://www.ted.com/talks/tristan_harris_how_a_handful_of_tech_companies_control_billions_of_minds_every_day/transcript",
    duration: "17:08",
    note: "テクノロジーと注意力の話。テック業界にいると刺さる",
    difficulty: "medium",
    tags: ["tech", "psychology"],
  },
  {
    id: "obama-farewell",
    type: "youtube",
    title: "オバマ大統領 お別れ演説（抜粋）",
    url: "https://www.youtube.com/watch?v=paHYyaFRnag",
    scriptUrl: "https://obamawhitehouse.archives.gov/farewell",
    duration: "51:12",
    note: "最も聴きやすい英語の一つ。感動的",
    difficulty: "easy",
    tags: ["culture", "history"],
  },
];

export const SEED_ARTICLES: CuratedMaterial[] = [
  {
    id: "hn-top",
    type: "article",
    title: "Hacker News",
    url: "https://news.ycombinator.com",
    scriptUrl: null,
    duration: "10 min read",
    note: "技術系。短い記事が多くてサクッと読める",
    difficulty: "medium",
    tags: ["tech"],
  },
  {
    id: "aeon-main",
    type: "article",
    title: "Aeon",
    url: "https://aeon.co",
    scriptUrl: null,
    duration: "15 min read",
    note: "哲学・科学・文化。深い記事。世界観広げるのに最適",
    difficulty: "hard",
    tags: ["philosophy", "science", "culture"],
  },
  {
    id: "nautilus-main",
    type: "article",
    title: "Nautilus",
    url: "https://nautil.us",
    scriptUrl: null,
    duration: "12 min read",
    note: "科学×人文。読み物として面白い",
    difficulty: "medium",
    tags: ["science", "culture"],
  },
  {
    id: "wired-main",
    type: "article",
    title: "WIRED",
    url: "https://www.wired.com",
    scriptUrl: null,
    duration: "10 min read",
    note: "テック・科学・カルチャーの最新ニュース",
    difficulty: "medium",
    tags: ["tech", "science", "culture"],
  },
  {
    id: "atlantic-main",
    type: "article",
    title: "The Atlantic",
    url: "https://www.theatlantic.com",
    scriptUrl: null,
    duration: "15 min read",
    note: "深いジャーナリズム。政治・文化・テクノロジー",
    difficulty: "hard",
    tags: ["culture", "history", "economics"],
  },
  {
    id: "psyche-main",
    type: "article",
    title: "Psyche (by Aeon)",
    url: "https://psyche.co",
    scriptUrl: null,
    duration: "10 min read",
    note: "心理学・哲学のガイド記事。実践的で読みやすい",
    difficulty: "medium",
    tags: ["psychology", "philosophy"],
  },
];

export const SEED_WEEKLY: CuratedMaterial[] = [
  {
    id: "weekly-lex",
    type: "youtube",
    title: "Lex Fridman Podcast",
    url: "https://www.youtube.com/@lexfridman",
    scriptUrl: null,
    duration: "2-3 hours",
    note: "ゆっくり話す。AI・哲学・人生の深い話",
    difficulty: "medium",
    tags: ["tech", "philosophy"],
  },
  {
    id: "weekly-kurzgesagt",
    type: "youtube",
    title: "Kurzgesagt",
    url: "https://www.youtube.com/@kurzgesagt",
    scriptUrl: null,
    duration: "10-15 min",
    note: "ビジュアルで理解補完。ナレーションきれい",
    difficulty: "easy",
    tags: ["science", "environment"],
  },
  {
    id: "weekly-veritasium",
    type: "youtube",
    title: "Veritasium",
    url: "https://www.youtube.com/@veritasium",
    scriptUrl: null,
    duration: "15-25 min",
    note: "知的好奇心を刺激する系",
    difficulty: "medium",
    tags: ["science"],
  },
  {
    id: "weekly-school-of-life",
    type: "youtube",
    title: "The School of Life",
    url: "https://www.youtube.com/@theschooloflifetv",
    scriptUrl: null,
    duration: "5-15 min",
    note: "世界観を広げるのに最適。ブリティッシュ英語",
    difficulty: "easy",
    tags: ["philosophy", "psychology", "culture"],
  },
  {
    id: "weekly-3b1b",
    type: "youtube",
    title: "3Blue1Brown",
    url: "https://www.youtube.com/@3blue1brown",
    scriptUrl: null,
    duration: "15-25 min",
    note: "数学の美しさを伝える。ビジュアル主体で聴きやすい",
    difficulty: "medium",
    tags: ["science", "tech"],
  },
  {
    id: "weekly-nerdwriter",
    type: "youtube",
    title: "Nerdwriter1",
    url: "https://www.youtube.com/@Nerdwriter1",
    scriptUrl: null,
    duration: "8-12 min",
    note: "映画・アート・文化のエッセイ。語りが美しい",
    difficulty: "medium",
    tags: ["art", "culture"],
  },
];

export const FALLBACK_PROMPTS = [
  "今日やった仕事を英語で説明してみる",
  "昼に食べたものと感想を英語で",
  "最近もやっとしたことを英語で愚痴る",
  "朝起きてから今までを30秒で英語で振り返る",
  "今読んでる技術記事の内容を英語で要約",
  "週末の予定を英語で考える",
  "好きなツールの良いところを英語で3つ言う",
  "今の気分を英語で表現してみる",
  "直近のミーティングの内容を英語で伝えるつもりで",
  "自分が作ったツールの説明を英語でしてみる",
  "今日の天気と気温について英語で話す",
  "最近見た動画の感想を英語で",
  "コーヒーや紅茶の好みを英語で語る",
  "今抱えてるタスクの優先順位を英語で整理する",
  "最近読んだ本の内容を英語で30秒で紹介する",
  "旅行に行きたい場所を英語で3つ挙げて理由を言う",
  "自分の強みと弱みを英語で正直に話してみる",
  "昨日の夜やったことを英語で振り返る",
  "英語を勉強する理由を英語で説明してみる",
  "今使っているアプリの便利な機能を英語で紹介する",
  "理想の1日のスケジュールを英語で描写する",
];

export function pickFallbackListening(
  interests: string[],
  recentIds: string[],
): CuratedMaterial {
  const matched = SEED_LISTENING.filter(
    (m) =>
      !recentIds.includes(m.id) &&
      m.tags.some((t) => interests.includes(t)),
  );
  const pool = matched.length > 0 ? matched : SEED_LISTENING;
  const idx = getDeterministicIndex(pool.length);
  return pool[idx];
}

export function pickFallbackArticle(
  interests: string[],
  recentIds: string[],
): CuratedMaterial {
  const matched = SEED_ARTICLES.filter(
    (m) =>
      !recentIds.includes(m.id) &&
      m.tags.some((t) => interests.includes(t)),
  );
  const pool = matched.length > 0 ? matched : SEED_ARTICLES;
  const idx = getDeterministicIndex(pool.length);
  return pool[idx];
}

export function pickFallbackPrompt(): string {
  const idx = getDeterministicIndex(FALLBACK_PROMPTS.length);
  return FALLBACK_PROMPTS[idx];
}

function getDeterministicIndex(total: number): number {
  const d = new Date();
  return (d.getFullYear() * 366 + d.getMonth() * 31 + d.getDate()) % total;
}
