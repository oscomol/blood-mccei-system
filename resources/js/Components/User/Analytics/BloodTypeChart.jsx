import React from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from 'recharts'

const colors = {
  'A+':  '#2563eb',
  'A-':  '#bfdbfe',
  'AB+': '#1e3a8a',
  'AB-': '#1e40af',
  'B+':  '#93c5fd',
  'B-':  '#3b82f6',
  'O+':  '#1d4ed8',
  'O-':  '#60a5fa',
}

function BloodTypeChart({ data }) {
  return (
    <div className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
      <div className="border-b border-slate-100 px-6 py-5">
        <h3 className="text-lg font-semibold text-slate-900">Donors by Blood Type</h3>
        <p className="text-sm text-slate-500">Distribution of registered donors</p>
      </div>

      <div className="h-80 p-6">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="type" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8' }} />
            <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fill: '#94a3b8' }} />
            <Tooltip cursor={{ fill: 'transparent' }} />
            <Bar dataKey="count" radius={[6, 6, 0, 0]}>
              {data.map((d) => (
                <Cell key={d.type} fill={colors[d.type] ?? '#94a3b8'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default BloodTypeChart