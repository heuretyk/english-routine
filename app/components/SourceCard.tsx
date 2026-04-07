import type { CuratedMaterial } from "@/app/types/curation";

export function SourceCard({
  material,
  isToday,
}: {
  material: CuratedMaterial;
  isToday?: boolean;
}) {
  return (
    <div
      className={`bg-[#0f172a] rounded-[10px] p-3.5 mb-2 border relative ${
        isToday ? "border-[#166534]" : "border-[#1e293b]"
      }`}
    >
      {isToday && (
        <div className="absolute top-2.5 right-2.5 text-[9px] font-bold text-[#4ade80] bg-[#052e16] px-2 py-0.5 rounded tracking-wider">
          TODAY
        </div>
      )}
      {material.url ? (
        <a
          href={material.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-[#4ade80] no-underline block mb-1"
        >
          {material.title}
        </a>
      ) : (
        <div className="text-sm font-semibold text-[#e2e8f0] mb-1">
          {material.title}
        </div>
      )}
      <div className="text-xs text-[#64748b] leading-relaxed mb-2.5">
        {material.note}
      </div>
      {(material.type === "youtube" || material.type === "ted") && (
        <div className="flex gap-2">
          <a
            href={material.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#4ade80] text-[#020617] rounded-lg text-[13px] font-bold no-underline"
          >
            ▶ 聴く
          </a>
          {material.scriptUrl && (
            <a
              href={material.scriptUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#1e293b] text-[#94a3b8] rounded-lg text-[13px] font-medium no-underline"
            >
              📄 スクリプト
            </a>
          )}
        </div>
      )}
    </div>
  );
}
