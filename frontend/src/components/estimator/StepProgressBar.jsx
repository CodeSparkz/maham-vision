const STEPS = ['Services', 'Scope', 'Timeline', 'Summary']

export default function StepProgressBar({ current }) {
  return (
    <ol className="flex items-center w-full mb-10">
      {STEPS.map((label, i) => {
        const step = i + 1
        const isDone = step < current
        const isActive = step === current
        return (
          <li key={label} className="flex-1 flex items-center last:flex-none">
            <div className="flex flex-col items-center gap-2">
              <div
                className={`h-9 w-9 rounded-full flex items-center justify-center text-sm font-semibold border-2 transition-colors
                  ${isActive ? 'bg-indigo border-indigo text-white' : ''}
                  ${isDone ? 'bg-emerald border-emerald text-white' : ''}
                  ${!isActive && !isDone ? 'bg-white border-border text-slate-400' : ''}`}
              >
                {isDone ? '✓' : step}
              </div>
              <span className={`text-xs font-medium ${isActive ? 'text-indigo' : 'text-slate-400'}`}>{label}</span>
            </div>
            {step !== STEPS.length && (
              <div className={`flex-1 h-0.5 mx-2 ${isDone ? 'bg-emerald' : 'bg-border'}`} />
            )}
          </li>
        )
      })}
    </ol>
  )
}
