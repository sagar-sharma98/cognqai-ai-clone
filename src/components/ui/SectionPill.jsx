function SectionPill({ children, className = "" }) {
  return (
    <span
      className={`rounded-full bg-[#D1D5FF] px-4 py-1.5 font-inter text-[12px] font-bold uppercase tracking-wider text-[#1C2482] shadow-sm ${className}`}
    >
      {children}
    </span>
  );
}

export default SectionPill;
