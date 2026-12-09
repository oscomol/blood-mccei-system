import Modal from "../Shared/Modal";
import { Button } from "@/Components/ui/button";
import { cn } from "@/lib/utils";

const ACTION_BADGE = {
    created: "bg-emerald-100 text-emerald-700",
    updated: "bg-amber-100 text-amber-700",
    deleted: "bg-red-100 text-red-700",
};

const formatDate = (value) =>
    value
        ? new Date(value).toLocaleDateString("en-US", {
              month: "short",
              day: "2-digit",
              year: "numeric",
              timeZone: "Asia/Manila",
          })
        : "-";

function Row({ label, children }) {
    return (
        <div className="flex items-center justify-between gap-4 border-b border-slate-100 py-2.5 text-sm">
            <span className="text-slate-400">{label}</span>
            <span className="text-right text-slate-700">{children}</span>
        </div>
    );
}

function RecordDetails({ log }) {
    const r = log.record;

    if (!r) {
        return (
            <p className="mt-4 rounded-lg bg-slate-50 p-3 text-sm text-slate-500">
                This record no longer exists.
            </p>
        );
    }

    return (
        <div className="mt-4">
            <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
                Current record
            </p>

            {log.model === "Donor" && (
                <>
                    <Row label="Name">{r.full_name}</Row>
                    <Row label="Sex">{r.sex}</Row>
                    <Row label="Birth date">{r.birth_date_formatted}</Row>
                    <Row label="Blood type">{r.blood_type}</Row>
                    <Row label="Contact">{r.contact_number}</Row>
                    <Row label="Email">{r.email}</Row>
                    <Row label="Address">{r.address}</Row>
                    <Row label="Eligibility">{r.eligibility_status}</Row>
                    <Row label="Status">{r.lifecycle_status}</Row>
                </>
            )}

            {log.model === "Donation" && (
                <>
                    <Row label="Donation date">
                        {formatDate(r.donation_date)}
                    </Row>
                    <Row label="Blood type">{r.blood_type}</Row>
                    <Row label="Status">{r.donation_status}</Row>
                    <Row label="Next eligible">
                        {formatDate(r.next_eligible_date)}
                    </Row>
                    <Row label="Remarks">{r.remarks || "-"}</Row>
                </>
            )}
        </div>
    );
}

export default function LogDetailsModal({
    isOpen,
    setIsOpen,
    selectedLog,
    setSelectedLog,
}) {
    const close = () => {
        setIsOpen(false);
        setSelectedLog(null);
    };

    return (
        <Modal
            setOpen={setIsOpen}
            isOpen={isOpen}
            title="Log details"
            subtitle="Read-only record of this action"
            onDismiss={() => setSelectedLog(null)}
            size="sm"
        >
            {selectedLog && (
                <div>
                    <Row label="User">{selectedLog.user}</Row>
                    <Row label="Date">{selectedLog.date}</Row>
                    <Row label="Action">
                        <span
                            className={cn(
                                "inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold",
                                ACTION_BADGE[selectedLog.action] ??
                                    "bg-gray-100 text-gray-700",
                            )}
                        >
                            {`${selectedLog.action} ${selectedLog.model}`.toUpperCase()}
                        </span>
                    </Row>
                    <Row label="Record ID">
                        {selectedLog?.record?.display_id ||
                            selectedLog.model_id}
                    </Row>

                    <RecordDetails log={selectedLog} />
                </div>
            )}

            <div className="mt-6 flex justify-end">
                <Button type="button" variant="outline" onClick={close}>
                    Close
                </Button>
            </div>
        </Modal>
    );
}
