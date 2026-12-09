import AuthenticatedLayout2 from "@/Layouts/AuthenticatedLayout2";
import { Head } from "@inertiajs/react";
import React, { useState } from "react";
import AuditLogsTable from "@/Components/User/Audit/AuditLogsTable";
import ConfirmDeleteLogs from "@/Components/User/Audit/ConfirmDeleteLogs";
import LogDetailsModal from "@/Components/User/Audit/LogDetailsModal";

function AuditLog({ auditLogs, filters, hasLogs }) {
    console.log(filters);
    const [isOpen, setIsOpen] = useState(false);
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);
    const [selectedLog, setSelectedLog] = useState(null);

    const selectLog = (log) => {
        setSelectedLog(log);
        setIsConfirmOpen(true);
        setIsOpen(false);
    };

    const onView = (log) => {
        setSelectedLog(log);
        setIsConfirmOpen(false);
        setIsOpen(true);
    };

    const deleteAll = () => {
        setSelectedLog(null);
        setIsOpen(false);
        setIsConfirmOpen(true);
    };

    return (
        <>
            <AuthenticatedLayout2
                title="Audit Logs"
                subtitle="Track who added, edited, or deleted records">
                <Head title="Audit Logs" />
                <div className="space-y-4">
                    <AuditLogsTable
                        {...{
                            auditLogs,
                            selectLog,
                            onView,
                            filters,
                            deleteAll,
                            hasLogs
                        }}
                    />
                </div>
            </AuthenticatedLayout2>
            <ConfirmDeleteLogs
                {...{
                    isConfirmOpen,
                    setIsConfirmOpen,
                    selectedLog,
                    setSelectedLog,
                }}
            />
            <LogDetailsModal
                isOpen={isOpen}
                setIsOpen={setIsOpen}
                selectedLog={selectedLog}
                setSelectedLog={setSelectedLog}
            />
        </>
    );
}

export default AuditLog;
