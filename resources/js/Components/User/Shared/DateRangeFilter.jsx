import { useEffect, useState } from "react";
import { format } from "date-fns";
import { CalendarDays, X } from "lucide-react";
import { Button } from "@/Components/ui/button";
import { Calendar } from "@/Components/ui/calendar";
import { Input } from "@/Components/ui/input";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/Components/ui/popover";

const parseDate = (str) => (str ? new Date(str + "T00:00:00") : undefined);
const formatDate = (date) => (date ? format(date, "yyyy-MM-dd") : "");
const todayStr = () => format(new Date(), "yyyy-MM-dd");

export default function DateRangeFilter({ start, end, onApply }) {
    const [open, setOpen] = useState(false);
    const [from, setFrom] = useState(start ?? "");
    const [to, setTo] = useState(end ?? "");
    const [fromMonth, setFromMonth] = useState(parseDate(start) ?? new Date());
    const [toMonth, setToMonth] = useState(parseDate(end) ?? new Date());

    const syncFromProps = () => {
        setFrom(start ?? "");
        setTo(end ?? "");
        setFromMonth(parseDate(start) ?? new Date());
        setToMonth(parseDate(end) ?? new Date());
    };

    useEffect(() => {
        syncFromProps();
    }, [start, end]);

    const label =
        start && end
            ? `${format(parseDate(start), "MMM d, yyyy")} – ${format(parseDate(end), "MMM d, yyyy")}`
            : "Pick a date range";

    const handleFrom = (value) => {
        if (value > todayStr()) value = todayStr();
        setFrom(value);
        if (value && to && value > to) setTo(value);
        if (value) setFromMonth(parseDate(value));
    };

    const handleTo = (value) => {
        if (value > todayStr()) value = todayStr();
        setTo(value);
        if (value && from && value < from) setFrom(value);
        if (value) setToMonth(parseDate(value));
    };

    const apply = () => {
        if (!from || !to) return;
        onApply(from, to);
        setOpen(false);
    };

    const cancel = () => {
        syncFromProps();
        setOpen(false);
    };

    return (
        <div className="flex items-center gap-2">
            <Popover
                open={open}
                onOpenChange={(o) => (o ? setOpen(true) : cancel())}
            >
                <PopoverTrigger asChild>
                    <Button
                        variant="outline"
                        className="justify-start gap-2 font-normal"
                    >
                        <CalendarDays className="size-4 text-slate-400" />
                        {label}
                    </Button>
                </PopoverTrigger>

                <PopoverContent
                    className="w-auto p-4"
                    align="start"
                    alignOffset={-40}
                    collisionPadding={16}
                >
                    <div className="flex flex-col gap-4 md:flex-row">
                        <div className="flex flex-col gap-3">
                            <div>
                                <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-400">
                                    From
                                </label>
                                <Input
                                    type="date"
                                    className="w-40"
                                    value={from}
                                    readOnly
                                />
                            </div>
                            <div>
                                <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-400">
                                    To
                                </label>
                                <Input
                                    type="date"
                                    className="w-40"
                                    value={to}
                                    readOnly
                                />
                            </div>
                            <div className="flex gap-2">
                                <Button onClick={apply} disabled={!from || !to}>
                                    Filter
                                </Button>
                                <Button variant="outline" onClick={cancel}>
                                    Cancel
                                </Button>
                            </div>
                        </div>

                        <Calendar
                            mode="single"
                            month={fromMonth}
                            onMonthChange={setFromMonth}
                            selected={parseDate(from)}
                            onSelect={(d) => d && handleFrom(formatDate(d))}
                            disabled={{
                                after: to ? parseDate(to) : new Date(),
                            }}
                            toDate={new Date()}
                            className="rounded-md border"
                        />

                        <Calendar
                            mode="single"
                            month={toMonth}
                            onMonthChange={setToMonth}
                            selected={parseDate(to)}
                            onSelect={(d) => d && handleTo(formatDate(d))}
                            disabled={[
                                { after: new Date() },
                                ...(from ? [{ before: parseDate(from) }] : []),
                            ]}
                            toDate={new Date()}
                            className="rounded-md border"
                        />
                    </div>
                </PopoverContent>
            </Popover>
        </div>
    );
}
