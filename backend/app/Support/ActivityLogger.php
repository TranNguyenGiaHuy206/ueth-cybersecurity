<?php

namespace App\Support;

use App\Models\ActivityLog;
use Illuminate\Http\Request;

class ActivityLogger
{
    public static function log(
        ?Request $request,
        string $action,
        string $description,
        ?string $targetType = null,
        string|int|null $targetId = null
    ): void {
        try {
            $user = $request?->user();
            ActivityLog::create([
                'user_id' => $user?->id,
                'user_name' => $user?->name ?? 'Hệ thống',
                'user_role' => $user?->role ?? 'system',
                'action' => $action,
                'target_type' => $targetType,
                'target_id' => $targetId !== null ? (string) $targetId : null,
                'description' => mb_substr($description, 0, 500),
                'ip_address' => $request?->ip(),
                'created_at' => now(),
            ]);
        } catch (\Throwable) {
            // Never block business operations if audit logging fails
        }
    }
}
