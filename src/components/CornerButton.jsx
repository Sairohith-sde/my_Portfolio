import React from 'react';

export default function CornerButton({
  href,
  onClick,
  children,
  variant = 'cyan', // 'cyan' | 'white'
  className = '',
  target,
  rel,
  type = 'button',
}) {
  const baseBtn =
    variant === 'white'
      ? 'bg-white hover:bg-[#22d3ee] text-slate-950 shadow-[0_0_32px_rgba(34,211,238,0.28)]'
      : 'bg-[#22d3ee] hover:bg-cyan-300 text-slate-950 shadow-[0_0_28px_rgba(34,211,238,0.25)]';

  const content = (
    <>
      {/* Top-Left Corner Bracket */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-1.5 -left-1.5 w-3 h-3 border-t-2 border-l-2 border-[#22d3ee] transition-all duration-200 group-hover:-top-2 group-hover:-left-2"
      />
      {/* Top-Right Corner Bracket */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-1.5 -right-1.5 w-3 h-3 border-t-2 border-r-2 border-[#22d3ee] transition-all duration-200 group-hover:-top-2 group-hover:-right-2"
      />
      {/* Bottom-Left Corner Bracket */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1.5 -left-1.5 w-3 h-3 border-b-2 border-l-2 border-[#22d3ee] transition-all duration-200 group-hover:-bottom-2 group-hover:-left-2"
      />
      {/* Bottom-Right Corner Bracket */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1.5 -right-1.5 w-3 h-3 border-b-2 border-r-2 border-[#22d3ee] transition-all duration-200 group-hover:-bottom-2 group-hover:-right-2"
      />
      <span
        className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-bold tracking-tight transition-all duration-200 active:scale-[0.98] ${baseBtn} ${className}`}
      >
        {children}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        className="group relative inline-flex cursor-pointer"
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className="group relative inline-flex cursor-pointer"
    >
      {content}
    </button>
  );
}
