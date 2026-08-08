export default function Logo({ size = 'md' }) {
  const dims = size === 'sm' ? 34 : 40
  return (
    <div className="flex items-center gap-2 select-none">
      <svg width={dims} height={dims} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="mGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="50%" stopColor="#4F46E5" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
        </defs>
        <rect width="48" height="48" rx="12" fill="url(#mGrad)" />
        <path
          d="M11 34V15.5C11 14.67 11.67 14 12.5 14C13.02 14 13.5 14.27 13.77 14.71L23 29.5L32.23 14.71C32.5 14.27 32.98 14 33.5 14C34.33 14 35 14.67 35 15.5V34"
          stroke="white"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
      <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white leading-none">
        Maham's <span className="font-extrabold">Vision</span>
      </span>
    </div>
  )
}
