<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use App\Models\Concerns\Auditable;

class Donation extends Model
{
    use HasFactory, Auditable;

    protected $fillable = [
        'donor_id',
        'donation_date',
        'blood_type',
        'donation_status',
        'next_eligible_date',
        'remarks',
    ];

    protected $casts = [
        'donation_date'      => 'date',
        'next_eligible_date' => 'date',
    ];

    public function getDisplayIdAttribute(): string
    {
        return 'DON-' . ($this->created_at?->format('Y') ?? now()->format('Y'))
            . '-' . str_pad($this->id, 4, '0', STR_PAD_LEFT);
    }

    public function displayId(): string
    {
        return $this->display_id;
    }

    protected $appends = ['display_id'];

    public function donor(): BelongsTo
    {
        return $this->belongsTo(Donor::class);
    }

    public function auditLabel(): string
    {
        return 'Donation of "' . ($this->donor?->first_name ?? 'unknown donor') . '"';
    }
}
