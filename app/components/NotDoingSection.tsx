export function NotDoingSection() {
  return (
    <div className="mb-6">
      <div className="text-[11px] font-semibold text-[#64748b] uppercase tracking-wider mb-2.5">
        やらないこと
      </div>
      <div className="bg-[#0f172a] rounded-[10px] border border-[#1e293b] p-3 px-3.5">
        {["TOEIC対策", "単語帳の丸暗記", "完璧に聞き取れるまでリピート"].map(
          (item) => (
            <div
              key={item}
              className="text-[13px] text-[#64748b] py-1 line-through decoration-[#334155]"
            >
              ✕ {item}
            </div>
          ),
        )}
      </div>
    </div>
  );
}
