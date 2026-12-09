<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\AuditLog;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Auth;

class AuditLogsController extends Controller
{

    public function index(Request $request)
    {
        $request->validate([
            'date_start' => ['nullable', 'date', 'before_or_equal:today'],
            'date_end'   => ['nullable', 'date', 'after_or_equal:date_start', 'before_or_equal:today'],
        ]);

        $start = $request->query('date_start');
        $end   = $request->query('date_end');

        if (! $start && ! $end) {
            $start = now()->startOfMonth()->toDateString();
            $end   = now()->toDateString();
        }

        $auditLogs = AuditLog::with(['user:id,name', 'auditable'])
            ->when($start, fn($q, $s) => $q->whereDate('created_at', '>=', $s))
            ->when($end, fn($q, $e) => $q->whereDate('created_at', '<=', $e))
            ->latest()
            ->paginate(10)
            ->withQueryString();

        $auditLogs->through(fn($log) => [
            'id'          => $log->id,
            'user'        => $log->user?->name ?? 'Unknown user',
            'action'      => $log->action,
            'description' => $log->description,
            'model'       => class_basename($log->model_type),
            'model_id'    => $log->model_id,
            'record'      => $log->auditable,
            'date'        => $log->created_at->format('M d, Y h:i A'),
        ]);

        return inertia('AuditLog', [
            'auditLogs' => $auditLogs,
            'hasLogs'    => AuditLog::exists(),
            'filters'   => [
                'date_start' => $start,
                'date_end'   => $end,
            ],
        ]);
    }

    public static function log(string $action, Model|string $model, ?int $modelId = null): AuditLog
    {
        $isModel = $model instanceof Model;

        return AuditLog::create([
            'user_id'     => Auth::id(),
            'action'      => $action,
            'model_type'  => $isModel ? $model::class : $model,
            'model_id'    => $isModel ? $model->getKey() : $modelId,
            'description' => $isModel && method_exists($model, 'auditLabel')
                ? $model->auditLabel()
                : null,
        ]);
    }

    public function destroy(AuditLog $auditLog)
    {
        try {
            $auditLog->delete();
            return redirect()->back()->with('success', 'Log deleted successfully.');
        } catch (\Exception $e) {
            return redirect()->back()->with('error', 'Failed to delete Log. Please try again.');
        }
    }

    public function deleteAll()
    {
        try {
            AuditLog::query()->delete();

            return redirect()->back()->with('success', 'All logs deleted successfully.');
        } catch (\Exception $e) {
            return redirect()->back()->with('error', 'Failed to delete logs. Please try again.');
        }
    }
}
