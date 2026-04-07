export interface CuratedMaterial {
  id: string;
  type: "youtube" | "ted" | "podcast" | "article";
  title: string;
  url: string;
  scriptUrl: string | null;
  duration: string | null;
  note: string;
  difficulty: "easy" | "medium" | "hard";
  tags: string[];
}

export interface DailyCuration {
  date: string;
  profileHash: string;
  listening: CuratedMaterial;
  vocabSource: CuratedMaterial;
  prompt: string;
  weekly: CuratedMaterial | null;
  generatedAt: string;
}
