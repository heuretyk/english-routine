"use client";

const MILESTONES = [7, 14, 30, 60, 90, 180, 365];

export function ShareButton({ streak }: { streak: number }) {
  const milestone = MILESTONES.find((m) => m === streak);
  if (!milestone) return null;

  const handleShare = async () => {
    const text = `English Routine ${milestone}日連続達成！ 🔥\n自分の興味を英語で広げる毎日の習慣`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: "English Routine",
          text,
          url: window.location.origin,
        });
      } catch {
        /* user cancelled */
      }
    } else {
      await navigator.clipboard.writeText(text);
      alert("コピーしました");
    }
  };

  return (
    <button
      onClick={handleShare}
      className="w-full py-3 bg-[#052e16] border border-[#166534] rounded-xl text-[#4ade80] text-sm font-semibold mb-5 transition-colors hover:bg-[#0a3d1f]"
    >
      🔥 {milestone}日連続達成！ — シェアする
    </button>
  );
}
