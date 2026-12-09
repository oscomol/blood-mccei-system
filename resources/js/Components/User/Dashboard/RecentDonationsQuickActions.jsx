import React from "react";
import { Card, CardContent, CardHeader } from "@/Components/ui/card";
import { Droplet } from "lucide-react";
import { cn } from "@/lib/utils";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/Components/ui/table";

const STATUS_BADGE = {
    Completed: "bg-emerald-100 text-emerald-700",
    Deferred: "bg-amber-100 text-amber-700",
    Scheduled: "bg-gray-100 text-gray-700",
};

const thClass = "text-xs font-semibold uppercase tracking-wide text-slate-400";
const tdClass = "py-3";

function CardTitleRow({ icon: Icon, title, subtitle, action }) {
    return (
        <CardHeader className="flex-row items-start justify-between space-y-0 border-b border-slate-100 pb-4">
            <div className="flex items-start gap-2.5">
                <Icon className="mt-0.5 size-5 text-blue-600" />
                <div>
                    <p className="text-sm font-semibold text-slate-900">
                        {title}
                    </p>
                    {subtitle && (
                        <p className="text-xs text-slate-400">{subtitle}</p>
                    )}
                </div>
            </div>
            {action}
        </CardHeader>
    );
}

const RecentDonationsQuickActions = ({ recentDonations }) => {
    return (
        <div>
            {/* Recent Donations */}
            <Card className="rounded-2xl border-slate-200 shadow-sm lg:col-span-2">
                <CardTitleRow
                    icon={Droplet}
                    title="Recent Donations"
                    subtitle="Latest recorded donations"
                />
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow className="hover:bg-transparent">
                                <TableHead className={thClass}>ID</TableHead>
                                <TableHead className={thClass}>Donor</TableHead>
                                <TableHead className={thClass}>Date</TableHead>
                                <TableHead className={thClass}>
                                    Blood Type
                                </TableHead>
                                <TableHead className={thClass}>
                                    Remarks
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {recentDonations.map((d) => (
                                <TableRow key={d.id}>
                                    <TableCell
                                        className={cn(
                                            tdClass,
                                            "text-slate-600",
                                        )}
                                    >
                                        {d.displayId}
                                    </TableCell>
                                    <TableCell
                                        className={cn(
                                            tdClass,
                                            "text-slate-600",
                                        )}
                                    >
                                        {d.name}
                                    </TableCell>
                                    <TableCell
                                        className={cn(
                                            tdClass,
                                            "text-slate-600",
                                        )}
                                    >
                                        {d.date}
                                    </TableCell>
                                    <TableCell className={tdClass}>
                                        <span className="rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-500">
                                            {d.bloodType}
                                        </span>
                                    </TableCell>
                                    <TableCell className={tdClass}>
                                        <span
                                            className={cn(
                                                "rounded-full px-2.5 py-1 text-xs font-semibold",
                                                STATUS_BADGE[d.status],
                                            )}
                                        >
                                            {d.status}
                                        </span>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
};

export default RecentDonationsQuickActions;
