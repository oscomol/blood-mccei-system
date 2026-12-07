import React from 'react'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'

const colors = {
  Completed: '#52b788',
  Scheduled: '#4f83ee',
  Deferred:  '#eaa23b',
  Failed:    '#e05252',
}

function DonationStatusChart({ data }) {
  return (
    <div className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
      <div className="border-b border-slate-100 px-6 py-5">
        <h3 className="text-lg font-semibold text-slate-900">Donation Status Summary</h3>
        <p className="text-sm text-slate-500">Overall status breakdown</p>
      </div>

      <div className="p-6">
        <div className="mx-auto h-56 w-56">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="count"
                nameKey="status"
                innerRadius="60%"
                outerRadius="100%"
                stroke="#fff"
                strokeWidth={2}
              >
                {data.map((d) => (
                  <Cell key={d.status} fill={colors[d.status] ?? '#94a3b8'} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <ul className="mt-6 space-y-3">
          {data.map((d) => (
            <li key={d.status} className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-slate-600">
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: colors[d.status] ?? '#94a3b8' }}
                />
                {d.status}
              </div>
              <div>
                <span className="font-semibold text-slate-900">{d.count}</span>
                <span className="ml-1 text-sm text-slate-400">({d.percent}%)</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default DonationStatusChart