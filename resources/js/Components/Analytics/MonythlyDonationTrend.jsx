import React from "react";
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

function MonthlyDonationTrend({ monthlyDonation }) {
    return (
        <div className="flex h-full flex-col rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 lg:col-span-2">
            <div className="border-b border-slate-100 px-6 py-5">
                <h3 className="text-lg font-semibold text-slate-900">
                    Monthly Donation Trend
                </h3>
                <p className="text-sm text-slate-500">
                    Completed vs scheduled, last 12 months
                </p>
            </div>

            <div className="relative min-h-80 flex-1">
                <div className="absolute inset-0 p-6">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                            data={monthlyDonation}
                            margin={{ left: -20, right: 10, top: 10 }}
                        >
                            <defs>
                                <linearGradient
                                    id="donationFill"
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                >
                                    <stop
                                        offset="5%"
                                        stopColor="#2563eb"
                                        stopOpacity={0.15}
                                    />
                                    <stop
                                        offset="95%"
                                        stopColor="#2563eb"
                                        stopOpacity={0}
                                    />
                                </linearGradient>
                            </defs>
                            <CartesianGrid
                                strokeDasharray="3 3"
                                vertical={false}
                                stroke="#e2e8f0"
                            />
                            <XAxis
                                dataKey="month"
                                tick={{ fontSize: 12, fill: "#94a3b8" }}
                                axisLine={false}
                                tickLine={false}
                            />
                            <YAxis
                                tick={{ fontSize: 12, fill: "#94a3b8" }}
                                axisLine={false}
                                tickLine={false}
                            />
                            <Tooltip
                                contentStyle={{
                                    borderRadius: 12,
                                    borderColor: "#e2e8f0",
                                    fontSize: 13,
                                }}
                                labelStyle={{ fontWeight: 600 }}
                            />
                            <Area
                                type="monotone"
                                dataKey="donations"
                                name="Completed"
                                stroke="#2563eb"
                                strokeWidth={2.5}
                                fill="url(#donationFill)"
                            />
                            <Area
                                type="monotone"
                                dataKey="pending"
                                name="Scheduled"
                                stroke="#f59e0b"
                                strokeWidth={2}
                                strokeDasharray="4 3"
                                fill="none"
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}

export default MonthlyDonationTrend;
