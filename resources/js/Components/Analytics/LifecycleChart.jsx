import React from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const colors = {
    Active: "#52b788",
    Inactive: "#94a3b8",
    Deferred: "#eaa23b",
    New: "#4f83ee",
};

function LifecycleChart({ data }) {
    return (
        <div className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
            <div className="border-b border-slate-100 px-6 py-5">
                <h3 className="text-lg font-semibold text-slate-900">
                    Donor Lifecycle Status
                </h3>
                <p className="text-sm text-slate-500">
                    Current lifecycle distribution
                </p>
            </div>

            <div className="flex items-center gap-8 p-6">
                <div className="h-64 w-64 shrink-0">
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
                                    <Cell
                                        key={d.status}
                                        fill={colors[d.status] ?? "#94a3b8"}
                                    />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                <ul className="flex-1 space-y-4">
                    {data.map((d) => (
                        <li
                            key={d.status}
                            className="flex items-center justify-between"
                        >
                            <div className="flex items-center gap-3 text-slate-600">
                                <span
                                    className="h-3 w-3 rounded-full"
                                    style={{
                                        backgroundColor:
                                            colors[d.status] ?? "#94a3b8",
                                    }}
                                />
                                {d.status}
                            </div>
                            <span className="font-semibold text-slate-900">
                                {d.count}
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default LifecycleChart;
