import React from "react";
import {
    Table,
    TableBody,
    TableHead,
    TableHeader,
    TableRow,
} from "@/Components/ui/table";
import { Card, CardHeader } from "@/Components/ui/card";
import AuditLogList from "./AuditLogList";
import PaginatedNav from "@/Components/User/Shared/PaginatedNav";
import DateRangeFilter from "../Shared/DateRangeFilter";
import { router } from "@inertiajs/react";
import { Button } from "@/Components/ui/button";
import { Trash } from "lucide-react";

const thClass = "text-xs font-semibold uppercase tracking-wide text-slate-400";

function AuditLogsTable({
    auditLogs,
    selectLog,
    onView,
    filters,
    deleteAll,
    hasLogs
}) {
    const applyFilter = (start, end) => {
        router.get(
            route("audit-logs"),
            { date_start: start, date_end: end },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    };

    return (
        <Card className="rounded-2xl border-slate-200 shadow-sm">
            <CardHeader className="border-b border-slate-100 px-4 pt-4 pb-2">
                <div className="flex items-center justify-between ">
                    <p className="text-base font-semibold text-slate-900">
                        Activity Logs
                    </p>
                    <div className="flex flex-center items-center gap-3">
                        <DateRangeFilter
                            start={filters.date_start}
                            end={filters.date_end}
                            onApply={applyFilter}
                        />
                        <Button
                            onClick={deleteAll}
                            className="bg-red-600 text-white shadow-sm hover:bg-red-700"
                            disabled={!hasLogs}
                        >
                            <Trash />
                            Delete all
                        </Button>
                    </div>
                </div>
            </CardHeader>
            <div className="overflow-x-auto">
                <Table>
                    <TableHeader>
                        <TableRow className="hover:bg-transparent">
                            <TableHead className={thClass}>User</TableHead>
                            <TableHead className={thClass}>Date</TableHead>
                            <TableHead className={thClass}>Activity</TableHead>
                            <TableHead className={thClass}>
                                Description
                            </TableHead>
                            <TableHead className={thClass}>Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {auditLogs.data.map((log) => (
                            <AuditLogList
                                key={log.id}
                                log={log}
                                selectLog={selectLog}
                                onView={onView}
                            />
                        ))}
                    </TableBody>
                </Table>
            </div>
            <PaginatedNav {...{ paginateData: auditLogs }} />
        </Card>
    );
}

export default AuditLogsTable;
