import React from "react";
import Title from "./Title";
import StatCard from "./StatCard";
import MonythlyDonationTrend from "./MonythlyDonationTrend";
import DonationStatusChart from "./DonationStatusChart";

function DonationAnalytics({ donationAnalytics, monthlyDonation, donationStatus }) {
    return (
        <div className="mt-3">
            <Title
                label="Donation Analytics"
                className="mb-3"
                bdrColor="bg-red-500"
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {donationAnalytics.map((item) => (
                    <StatCard
                        key={item.label}
                        label={item.label}
                        value={item.value}
                        subtext={item.subLabel}
                        color={item.color}
                    />
                ))}
            </div>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 mt-4">
                <MonythlyDonationTrend monthlyDonation={monthlyDonation} />
                <DonationStatusChart data={donationStatus} />
            </div>
        </div>
    );
}

export default DonationAnalytics;
