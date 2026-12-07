<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\Donor;
use App\Models\Donation;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;
use Carbon\Carbon;

class DashboardController extends Controller
{
    public function index()
    {
        $year = now()->year;

        $rows = Donation::whereYear('donation_date', $year)
            ->selectRaw("MONTH(donation_date) as m,
                        COUNT(*) as donations,
                        SUM(donation_status = 'Scheduled') as pending")
            ->groupBy('m')
            ->get()
            ->keyBy('m');

        $monthlyDonation = collect(range(1, 12))->map(fn($m) => [
            'month'     => Carbon::create($year, $m, 1)->format('M'),
            'donations' => (int) ($rows[$m]->donations ?? 0),
            'pending'   => (int) ($rows[$m]->pending ?? 0),
        ])->values();

        $colors = [
            'A+'  => '#2563eb',
            'A-'  => '#bfdbfe',
            'AB+' => '#1e3a8a',
            'AB-' => '#1e40af',
            'B+'  => '#93c5fd',
            'B-'  => '#3b82f6',
            'O+'  => '#1d4ed8',
            'O-'  => '#60a5fa',
        ];

        $counts = Donation::selectRaw('blood_type, COUNT(*) as value')
            ->groupBy('blood_type')
            ->pluck('value', 'blood_type');

        $bloodTypeData = collect($colors)->map(fn($color, $type) => [
            'type'  => $type,
            'value' => (int) ($counts[$type] ?? 0),
            'color' => $color,
        ])->values();

        $recentDonations = Donation::with('donor')
            ->latest('donation_date')
            ->limit(4)
            ->get()
            ->map(fn($d) => [
                'name'      => trim(($d->donor->first_name ?? '') . ' ' . ($d->donor->last_name ?? '')) ?: '-',
                'id'        => 'DON' . str_pad($d->id, 3, '0', STR_PAD_LEFT),
                'date'      => $d->donation_date->format('M d, Y'),
                'bloodType' => $d->blood_type,
                'status'    => $d->donation_status,
            ]);

        return Inertia::render('Dashboard', [
            'stats' => [
                ['label' => 'TOTAL DONORS',    'value' => Donor::count()],
                ['label' => 'ELIGIBLE DONORS', 'value' => Donor::where('eligibility_status', 'Eligible')->count()],
                ['label' => 'TOTAL DONATIONS', 'value' => Donation::count()],
            ],
            'monthlyDonation' => $monthlyDonation,
            'bloodTypes' => $bloodTypeData,
            'recentDonations' => $recentDonations
        ]);
    }

    public function analytics()
    {
        $c = Donor::selectRaw("
        COUNT(*) as total,
        COALESCE(SUM(eligibility_status = 'Eligible'), 0) as eligible,
        COALESCE(SUM(lifecycle_status = 'Deferred'), 0) as deferred,
        COALESCE(SUM(lifecycle_status = 'Active'), 0) as active
    ")->first();

        $total = (int) $c->total;
        $eligible = (int) $c->eligible;

        $donorAnalytics = [
            [
                'label'    => 'Total Donors',
                'value'    => $total,
                'subLabel' => 'All registered',
                'color'    => 'blue',
            ],
            [
                'label'    => 'Eligible',
                'value'    => $eligible,
                'subLabel' => ($total ? round($eligible / $total * 100) : 0) . '% of total',
                'color'    => 'green',
            ],
            [
                'label'    => 'Active Lifecycle',
                'value'    => (int) $c->active,
                'subLabel' => 'Active donors',
                'color'    => 'indigo',
            ],
            [
                'label'    => 'Deferred',
                'value'    => (int) $c->deferred,
                'subLabel' => 'Temporarily deferred',
                'color'    => 'amber',
            ],
        ];

        $counts = Donor::selectRaw('blood_type, COUNT(*) as count')
            ->groupBy('blood_type')
            ->pluck('count', 'blood_type');

        $bloodTypes = collect(['A+', 'A-', 'AB+', 'AB-', 'B+', 'B-', 'O+', 'O-'])
            ->map(fn($t) => ['type' => $t, 'count' => (int) ($counts[$t] ?? 0)])
            ->sortByDesc('count')
            ->values();

        $lifecycleCounts = Donor::selectRaw('lifecycle_status, COUNT(*) as count')
            ->groupBy('lifecycle_status')
            ->pluck('count', 'lifecycle_status');

        $lifecycleStatus = collect(['Active', 'New', 'Deferred'])
            ->map(fn($s) => ['status' => $s, 'count' => (int) ($lifecycleCounts[$s] ?? 0)])
            ->values();

        $d = Donation::selectRaw("
    COUNT(*) as total,
    COALESCE(SUM(donation_status = 'Completed'), 0) as completed,
    COALESCE(SUM(donation_status = 'Deferred'), 0) as deferred,
    COALESCE(SUM(donation_status = 'Scheduled' AND YEAR(donation_date) = ?), 0) as scheduled
", [now()->year])->first();

        $donationTotal = (int) $d->total;
        $donationCompleted = (int) $d->completed;

        $donationAnalytics = [
            [
                'label'    => 'Total Donations',
                'value'    => $donationTotal,
                'subLabel' => 'All-time',
                'color'    => 'red',
            ],
            [
                'label'    => 'Completed',
                'value'    => $donationCompleted,
                'subLabel' => ($donationTotal ? round($donationCompleted / $donationTotal * 100) : 0) . '% success rate',
                'color'    => 'green',
            ],
            [
                'label'    => 'Deferred',
                'value'    => (int) $d->deferred,
                'subLabel' => 'Temporarily deferred',
                'color'    => 'amber',
            ],
            [
                'label'    => 'Scheduled',
                'value'    => (int) $d->scheduled,
                'subLabel' => 'This year',
                'color'    => 'slate',
            ],
        ];

        $year = now()->year;

        $rows = Donation::whereYear('donation_date', $year)
            ->selectRaw("MONTH(donation_date) as m,
                        COUNT(*) as donations,
                        SUM(donation_status = 'Scheduled') as pending")
            ->groupBy('m')
            ->get()
            ->keyBy('m');

        $monthlyDonation = collect(range(1, 12))->map(fn($m) => [
            'month'     => Carbon::create($year, $m, 1)->format('M'),
            'donations' => (int) ($rows[$m]->donations ?? 0),
            'pending'   => (int) ($rows[$m]->pending ?? 0),
        ])->values();

        $statusCounts = Donation::selectRaw('donation_status, COUNT(*) as count')
            ->groupBy('donation_status')
            ->pluck('count', 'donation_status');

        $statuses = ['Completed', 'Scheduled', 'Deferred'];
        $statusTotal = $statusCounts->sum();

        $donationStatus = collect($statuses)
            ->map(function ($s) use ($statusCounts, $statusTotal) {
                $count = (int) ($statusCounts[$s] ?? 0);

                return [
                    'status'  => $s,
                    'count'   => $count,
                    'percent' => $statusTotal ? round($count / $statusTotal * 100) : 0,
                ];
            })
            ->values();

        return Inertia::render('Analytics', [
            'donorAnalytics' => $donorAnalytics,
            'bloodTypes' => $bloodTypes,
            'lifecycleStatus' => $lifecycleStatus,
            'donationAnalytics' => $donationAnalytics,
            'monthlyDonation' => $monthlyDonation,
            'donationStatus' => $donationStatus
        ]);
    }

    public function pdf()
    {
        return Pdf::loadView('pdf.analytics', $this->analyticsData() + [
            'generatedAt' => now()->format('F j, Y g:i A'),
        ])->setPaper('a4', 'portrait')->download('analytics-' . now()->format('Y-m-d') . '.pdf');
    }

    private function analyticsData(): array
    {
        // ---- Donor stat cards ----
        $c = Donor::selectRaw("
        COUNT(*) as total,
        COALESCE(SUM(eligibility_status = 'Eligible'), 0) as eligible,
        COALESCE(SUM(lifecycle_status = 'Deferred'), 0) as deferred,
        COALESCE(SUM(lifecycle_status = 'Active'), 0) as active
    ")->first();

        $total = (int) $c->total;
        $eligible = (int) $c->eligible;

        $donorAnalytics = [
            ['label' => 'Total Donors',     'value' => $total,             'subLabel' => 'All registered', 'color' => 'blue'],
            ['label' => 'Eligible',         'value' => $eligible,          'subLabel' => ($total ? round($eligible / $total * 100) : 0) . '% of total', 'color' => 'green'],
            ['label' => 'Active Lifecycle', 'value' => (int) $c->active,   'subLabel' => 'Active donors', 'color' => 'indigo'],
            ['label' => 'Deferred',         'value' => (int) $c->deferred, 'subLabel' => 'Temporarily deferred', 'color' => 'amber'],
        ];

        // ---- Donation stat cards ----
        $d = Donation::selectRaw("
        COUNT(*) as total,
        COALESCE(SUM(donation_status = 'Completed'), 0) as completed,
        COALESCE(SUM(donation_status = 'Deferred'), 0) as deferred,
        COALESCE(SUM(donation_status = 'Scheduled' AND YEAR(donation_date) = ?), 0) as scheduled
    ", [now()->year])->first();

        $donationTotal = (int) $d->total;
        $donationCompleted = (int) $d->completed;

        $donationAnalytics = [
            ['label' => 'Total Donations', 'value' => $donationTotal,       'subLabel' => 'All-time', 'color' => 'red'],
            ['label' => 'Completed',       'value' => $donationCompleted,   'subLabel' => ($donationTotal ? round($donationCompleted / $donationTotal * 100) : 0) . '% success rate', 'color' => 'green'],
            ['label' => 'Deferred',        'value' => (int) $d->deferred,   'subLabel' => 'Temporarily deferred', 'color' => 'amber'],
            ['label' => 'Scheduled',       'value' => (int) $d->scheduled,  'subLabel' => 'This year', 'color' => 'slate'],
        ];

        // ---- Blood types ----
        $counts = Donor::selectRaw('blood_type, COUNT(*) as count')
            ->groupBy('blood_type')->pluck('count', 'blood_type');

        $bloodTypes = collect(['A+', 'A-', 'AB+', 'AB-', 'B+', 'B-', 'O+', 'O-'])
            ->map(fn($t) => ['type' => $t, 'count' => (int) ($counts[$t] ?? 0)])
            ->sortByDesc('count')->values();

        // ---- Lifecycle ----
        $lifecycleCounts = Donor::selectRaw('lifecycle_status, COUNT(*) as count')
            ->groupBy('lifecycle_status')->pluck('count', 'lifecycle_status');

        $lifecycleStatus = collect(['Active', 'New', 'Deferred'])
            ->map(fn($s) => ['status' => $s, 'count' => (int) ($lifecycleCounts[$s] ?? 0)])
            ->values();

        // ---- Donation status ----
        $statusCounts = Donation::selectRaw('donation_status, COUNT(*) as count')
            ->groupBy('donation_status')->pluck('count', 'donation_status');

        $statuses = ['Completed', 'Scheduled', 'Deferred'];
        $statusTotal = collect($statuses)->sum(fn($s) => $statusCounts[$s] ?? 0);

        $donationStatus = collect($statuses)->map(function ($s) use ($statusCounts, $statusTotal) {
            $count = (int) ($statusCounts[$s] ?? 0);
            return [
                'status'  => $s,
                'count'   => $count,
                'percent' => $statusTotal ? round($count / $statusTotal * 100) : 0,
            ];
        })->values();

        // ---- Monthly trend ----
        $start = now()->startOfMonth()->subMonths(11);

        $monthly = Donation::selectRaw("
            DATE_FORMAT(donation_date, '%Y-%m') as ym,
            SUM(donation_status = 'Completed') as donations,
            SUM(donation_status = 'Scheduled') as pending
        ")
            ->where('donation_date', '>=', $start)
            ->groupBy('ym')->get()->keyBy('ym');

        $monthlyDonation = collect(range(0, 11))->map(function ($i) use ($start, $monthly) {
            $date = $start->copy()->addMonths($i);
            $row = $monthly->get($date->format('Y-m'));

            return [
                'month'     => $date->format('M Y'),
                'donations' => (int) ($row->donations ?? 0),
                'pending'   => (int) ($row->pending ?? 0),
            ];
        })->values();

        return compact(
            'donorAnalytics',
            'donationAnalytics',
            'bloodTypes',
            'lifecycleStatus',
            'donationStatus',
            'monthlyDonation'
        );
    }
}
