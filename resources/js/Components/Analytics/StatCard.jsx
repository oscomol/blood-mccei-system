import React from 'react'

const colors = {
  blue:   { bg: 'bg-blue-50',   text: 'text-blue-600' },
  green:  { bg: 'bg-emerald-50', text: 'text-emerald-600' },
  indigo: { bg: 'bg-indigo-50', text: 'text-indigo-600' },
  amber:  { bg: 'bg-amber-50',  text: 'text-amber-500' },
}

function BarsIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M8 18V9M12 18V5M16 18v-6" />
    </svg>
  )
}

function StatCard({ label, value, subtext, color = 'blue', icon, className = '' }) {
  const c = colors[color] ?? colors.blue

  return (
    <div className={`flex items-start justify-between rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 ${className}`}>
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">{label}</p>
        <p className="mt-1 text-4xl font-bold text-slate-900">{value}</p>
        <p className="text-sm mt-1 text-slate-500">{subtext}</p>
      </div>
      <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${c.bg} ${c.text}`}>
        {icon ?? <BarsIcon />}
      </div>
    </div>
  )
}

export default StatCard