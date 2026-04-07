export function HowTo({
  title,
  steps,
}: {
  title?: string;
  steps: string[];
}) {
  return (
    <div className="bg-[#0a0f1a] rounded-lg p-2.5 px-3">
      {title && (
        <div className="text-[10px] font-semibold text-[#475569] uppercase tracking-widest mb-1.5">
          {title}
        </div>
      )}
      {steps.map((step, i) => (
        <div key={i} className="text-xs text-[#94a3b8] leading-[1.8]">
          {step}
        </div>
      ))}
    </div>
  );
}
