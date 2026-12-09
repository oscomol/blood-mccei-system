import { TableCell, TableRow } from "@/Components/ui/table";
import { cn } from "@/lib/utils";
import ButtonIcon from "../Shared/ButtonIcon";
import { Info, Trash } from "lucide-react";

const ACTION_BADGE = {
    created: "bg-emerald-100 text-emerald-700",
    updated: "bg-amber-100 text-amber-700",
    deleted: "bg-red-100 text-red-700",
};

function AuditLogList({ log, selectLog, onView }) {
    const subject = log.description ?? "Unknown record";

    return (
        <TableRow>
            <TableCell className="text-slate-600 py-3">{log.user}</TableCell>
            <TableCell className="text-slate-600 py-3">{log.date}</TableCell>
            <TableCell className="py-3">
                <span
                    className={cn(
                        "rounded-full px-2.5 py-1 text-xs font-semibold capitalize",
                        ACTION_BADGE[log.action] ?? "bg-gray-100 text-gray-700",
                    )}
                >
                    {log.action}
                </span>
            </TableCell>
            <TableCell className="text-slate-600 py-3">
                {subject} {log.action} by {log.user}
            </TableCell>
            <TableCell>
                <div className="flex items-center gap-2 text-sm">
                    <ButtonIcon
                        Icon={<Info />}
                        clr="blue"
                        isDisabled={!log.record}
                        onBtnClick={()=>onView(log)}
                    />
                    <ButtonIcon
                        Icon={<Trash />}
                        clr="red"
                        onBtnClick={()=>selectLog(log)}
                    />
                </div>
            </TableCell>
        </TableRow>
    );
}

export default AuditLogList;
