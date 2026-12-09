<?php

namespace App\Models\Concerns;

use App\Http\Controllers\AuditLogsController;
use Illuminate\Database\Eloquent\Model;

trait Auditable
{
    public static function bootAuditable(): void
    {
        static::created(fn (Model $m) => AuditLogsController::log('created', $m));
        static::updated(fn (Model $m) => AuditLogsController::log('updated', $m));
        static::deleted(fn (Model $m) => AuditLogsController::log('deleted', $m));
    }
}