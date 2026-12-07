<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>Handugo - Analytics Report</title>
<style>
    @page { margin: 60px 50px 60px 50px; }
    body { font-family: 'DejaVu Sans', sans-serif; font-size: 10px; color: #111; line-height: 1.4; }

    .header { text-align: center; border-bottom: 2px solid #111; padding-bottom: 10px; margin-bottom: 14px; }
    .header h1 { font-size: 22px; margin: 0 0 2px; letter-spacing: 1px; }
    .header .org { font-size: 12px; font-weight: bold; color: #222; }
    .header .subtitle { font-size: 10px; margin-top: 6px; color: #444; }
    .header .date { font-size: 9px; color: #444; margin-top: 2px; }

    h2 { font-size: 11px; margin: 18px 0 6px; text-transform: uppercase; letter-spacing: .5px; border-bottom: 1px solid #999; padding-bottom: 3px; }
    p.note { margin: 0 0 6px; color: #444; font-size: 9px; }

    table { width: 100%; border-collapse: collapse; margin-bottom: 4px; page-break-inside: avoid; }
    th, td { border: 1px solid #999; padding: 5px 8px; text-align: left; }
    th { background: #e5e5e5; font-size: 9px; text-transform: uppercase; }
    td.num, th.num { text-align: right; width: 14%; }
    tr.total td { font-weight: bold; background: #f3f3f3; }

   .footer { position: fixed; bottom: -35px; left: 0; right: 0; border-top: 1px solid #999; padding-top: 5px; font-size: 8px; color: #555; }
.footer table { width: 100%; border: 0; margin: 0; }
.footer td { border: 0; padding: 0; }
.footer .page:after { content: counter(page); }

    
</style>
</head>
<body>

<div class="footer">
    <table>
        <tr>
            <td>Handugo &mdash; Bloodletting Drive of MCCEI</td>
            <td style="text-align: right;">Page <span class="page"></span></td>
        </tr>
    </table>
</div>
<div class="header">
    <h1>Handugo</h1>
    <div class="org">Bloodletting Drive of MCCEI</div>
    <div class="subtitle">Donor and Donation Analytics Report</div>
    <div class="date">Generated on {{ $generatedAt }}</div>
</div>

@php
    $bloodTotal = $bloodTypes->sum('count');
    $lifecycleTotal = $lifecycleStatus->sum('count');
    $statusTotal = $donationStatus->sum('count');
@endphp

{{-- 1 --}}
<h2>1. Donor Summary</h2>
<table>
    <thead>
        <tr><th>Metric</th><th class="num">Value</th><th>Remarks</th></tr>
    </thead>
    <tbody>
        @foreach ($donorAnalytics as $item)
            <tr>
                <td>{{ $item['label'] }}</td>
                <td class="num">{{ $item['value'] }}</td>
                <td>{{ $item['subLabel'] }}</td>
            </tr>
        @endforeach
    </tbody>
</table>

{{-- 2 --}}
<h2>2. Donors by Blood Type</h2>
<table>
    <thead>
        <tr><th>Blood Type</th><th class="num">Donors</th><th class="num">Share</th></tr>
    </thead>
    <tbody>
        @foreach ($bloodTypes as $b)
            <tr>
                <td>{{ $b['type'] }}</td>
                <td class="num">{{ $b['count'] }}</td>
                <td class="num">{{ $bloodTotal ? round($b['count'] / $bloodTotal * 100) : 0 }}%</td>
            </tr>
        @endforeach
        <tr class="total">
            <td>Total</td>
            <td class="num">{{ $bloodTotal }}</td>
            <td class="num">{{ $bloodTotal ? '100%' : '0%' }}</td>
        </tr>
    </tbody>
</table>

{{-- 3 --}}
<h2>3. Donor Lifecycle Status</h2>
<table>
    <thead>
        <tr><th>Status</th><th class="num">Donors</th><th class="num">Share</th></tr>
    </thead>
    <tbody>
        @foreach ($lifecycleStatus as $l)
            <tr>
                <td>{{ $l['status'] }}</td>
                <td class="num">{{ $l['count'] }}</td>
                <td class="num">{{ $lifecycleTotal ? round($l['count'] / $lifecycleTotal * 100) : 0 }}%</td>
            </tr>
        @endforeach
        <tr class="total">
            <td>Total</td>
            <td class="num">{{ $lifecycleTotal }}</td>
            <td class="num">{{ $lifecycleTotal ? '100%' : '0%' }}</td>
        </tr>
    </tbody>
</table>

{{-- 4 --}}
<h2>4. Donation Summary</h2>
<table>
    <thead>
        <tr><th>Metric</th><th class="num">Value</th><th>Remarks</th></tr>
    </thead>
    <tbody>
        @foreach ($donationAnalytics as $item)
            <tr>
                <td>{{ $item['label'] }}</td>
                <td class="num">{{ $item['value'] }}</td>
                <td>{{ $item['subLabel'] }}</td>
            </tr>
        @endforeach
    </tbody>
</table>

{{-- 5 --}}
<h2>5. Donation Status Summary</h2>
<table>
    <thead>
        <tr><th>Status</th><th class="num">Donations</th><th class="num">Share</th></tr>
    </thead>
    <tbody>
        @foreach ($donationStatus as $s)
            <tr>
                <td>{{ $s['status'] }}</td>
                <td class="num">{{ $s['count'] }}</td>
                <td class="num">{{ $s['percent'] }}%</td>
            </tr>
        @endforeach
        <tr class="total">
            <td>Total</td>
            <td class="num">{{ $statusTotal }}</td>
            <td class="num">{{ $statusTotal ? '100%' : '0%' }}</td>
        </tr>
    </tbody>
</table>

{{-- 6 --}}
<h2>6. Monthly Donation Trend</h2>
<p class="note">Last 12 months, by donation date.</p>
<table>
    <thead>
        <tr><th>Month</th><th class="num">Completed</th><th class="num">Scheduled</th></tr>
    </thead>
    <tbody>
        @foreach ($monthlyDonation as $m)
            <tr>
                <td>{{ $m['month'] }}</td>
                <td class="num">{{ $m['donations'] }}</td>
                <td class="num">{{ $m['pending'] }}</td>
            </tr>
        @endforeach
        <tr class="total">
            <td>Total</td>
            <td class="num">{{ $monthlyDonation->sum('donations') }}</td>
            <td class="num">{{ $monthlyDonation->sum('pending') }}</td>
        </tr>
    </tbody>
</table>

</body>
</html>