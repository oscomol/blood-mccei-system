import React, { useState } from "react";
import Modal from "../Shared/Modal";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/Components/ui/button";
import { router } from "@inertiajs/react";

export default function ConfirmDeleteLogs({
    isConfirmOpen,
    setIsConfirmOpen,
    selectedLog,
    setSelectedLog,
}) {
    const [processing, setProcessing] = useState(false);
    const isAll = !selectedLog;

    const close = () => {
        setIsConfirmOpen(false);
        setSelectedLog(null);
    };

    const confirmDelete = () => {
        setProcessing(true);

        const url = isAll
            ? route("audit-logs.deleteAll")
            : route("audit-logs.destroy", selectedLog.id);

        router.delete(url, {
            onSuccess: close,
            onFinish: () => setProcessing(false),
        });
    };

    return (
        <Modal
            setOpen={setIsConfirmOpen}
            isOpen={isConfirmOpen}
            title={isAll ? "Delete all logs" : "Delete log"}
            subtitle="This action cannot be undone."
            onDismiss={() => setSelectedLog(null)}
            size="sm"
        >
            <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
                <AlertTriangle className="mt-0.5 size-5 shrink-0 text-red-500" />
                <p className="text-sm text-red-700">
                    {isAll
                        ? "Are you sure you want to delete all logs? This will permanently remove every entry."
                        : "Are you sure you want to delete this log? This will permanently remove it."}
                </p>
            </div>

            <div className="mt-6 flex items-center justify-end gap-4">
                <Button type="button" onClick={close} variant="outline">
                    Cancel
                </Button>
                <Button
                    type="button"
                    onClick={confirmDelete}
                    disabled={processing}
                    className="bg-red-600 font-semibold text-white hover:bg-red-700"
                >
                    {isAll ? "Delete All" : "Delete Log"}
                </Button>
            </div>
        </Modal>
    );
}