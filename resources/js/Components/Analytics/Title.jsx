import React from 'react'

function Title({ label, className = '', bdrColor = 'bg-blue-600' }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span className={`h-4 w-1.5 rounded-full ${bdrColor}`} />
      <h2 className="font-semibold text-slate-700">{label}</h2>
    </div>
  )
}

export default Title