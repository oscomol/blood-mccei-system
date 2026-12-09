<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use App\Models\Concerns\Auditable;

class Donor extends Model
{
    use HasFactory, Auditable;

    protected $fillable = [
        'first_name',
        'middle_name',
        'last_name',
        'sex',
        'date_of_birth',
        'contact_number',
        'email',
        'blood_type',
        'address',
        'eligibility_status',
        'lifecycle_status',
    ];

    protected $casts = [
        'date_of_birth' => 'date',
    ];

    protected $appends = ['full_name', 'created_at_formatted', 'birth_date_formatted', 'display_id'];

    public function getDisplayIdAttribute(): string
    {
        return 'DNR-' . ($this->created_at?->format('Y') ?? now()->format('Y'))
            . '-' . str_pad($this->id, 4, '0', STR_PAD_LEFT);
    }

    public function displayId(): string
    {
        return $this->display_id;
    }

    public function getCreatedAtFormattedAttribute()
    {
        return $this->created_at?->format('M d, Y');
    }

    public function getBirthDateFormattedAttribute()
    {
        return $this->date_of_birth?->format('M d, Y');
    }

    public function getFullNameAttribute()
    {
        $middleInitial = $this->middle_name
            ? strtoupper(substr($this->middle_name, 0, 1)) . '.'
            : '';

        return trim(preg_replace('/\s+/', ' ', "{$this->first_name} {$middleInitial} {$this->last_name}"));
    }

    public function donations(): HasMany
    {
        return $this->hasMany(Donation::class);
    }

    public function auditLabel(): string
    {
        return 'Donor "' . trim("{$this->first_name} {$this->last_name}") . '"';
    }
}
