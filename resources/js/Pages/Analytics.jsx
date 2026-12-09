import DonationAnalytics from "@/Components/User/Analytics/DonationAnalytics";
import DonorAnalytics from "@/Components/User/Analytics/DonorAnalytics";
import { Button } from "@/Components/ui/button";
import AuthenticatedLayout2 from "@/Layouts/AuthenticatedLayout2";
import { Head } from "@inertiajs/react";
import { Printer } from "lucide-react";
import React from "react";

function Analytics({
    donorAnalytics,
    bloodTypes,
    lifecycleStatus,
    donationAnalytics,
    monthlyDonation,
    donationStatus,
}) {
    return (
        <AuthenticatedLayout2
            title="Analytics and Reports"
            subtitle="Descriptive analytics based on historical system data — no AI or predictive modeling"
            actionButton={
                <div className="flex gap-3">
                    <Button
                        asChild
                        className="bg-blue-600 text-white shadow-sm hover:bg-blue-700"
                    >
                        <a href={route("analytics.pdf")}>
                            <Printer />
                            Print
                        </a>
                    </Button>
                </div>
            }
        >
            <Head title="Reports & Analytics" />
            <div className="flex flex-col gap-4">
                <DonorAnalytics
                    donorAnalytics={donorAnalytics}
                    bloodTypes={bloodTypes}
                    lifecycleStatus={lifecycleStatus}
                />
                <DonationAnalytics
                    donationAnalytics={donationAnalytics}
                    monthlyDonation={monthlyDonation}
                    donationStatus={donationStatus}
                />
            </div>
        </AuthenticatedLayout2>
    );
}

export default Analytics;
