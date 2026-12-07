import React from "react";
import Title from "./Title";
import StatCard from "./StatCard";
import BloodTypeChart from "./BloodTypeChart";
import LifecycleChart from "./LifecycleChart";

function DonorAnalytics({ donorAnalytics, bloodTypes, lifecycleStatus }) {
    return (
        <div>
            <Title label="Donor Analytics" className="mb-3" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {donorAnalytics.map((item) => (
                    <StatCard
                        key={item.label}
                        label={item.label}
                        value={item.value}
                        subtext={item.subLabel}
                        color={item.color}
                    />
                ))}
            </div>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 mt-4">
                <BloodTypeChart data={bloodTypes} />
                <LifecycleChart data={lifecycleStatus} />
            </div>
        </div>
    );
}

export default DonorAnalytics;
