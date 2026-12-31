<?php

namespace App\Http\Middleware;

use App\Models\Role;
use App\Models\User;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;
use Symfony\Component\HttpFoundation\Response;

class AdminTokenAuth
{
    public const STAFF_ROLES = ['admin', 'editor', 'support'];

    public const ROLE_PERMISSIONS = [
        'admin' => ['overview', 'poc', 'contacts', 'resources', 'use_cases', 'partners', 'testimonials', 'faqs', 'layout', 'footer', 'rbac', 'settings', 'audit_logs', 'trash', 'infrastructure'],
        'editor' => ['overview', 'resources', 'use_cases', 'partners', 'testimonials', 'faqs', 'layout', 'footer'],
        'support' => ['overview', 'poc', 'contacts'],
    ];

    public static function staffRoleSlugs(): array
    {
        try {
            if (Schema::hasTable('roles')) {
                $slugs = Role::query()->pluck('slug')->all();
                if (! empty($slugs)) {
                    return array_values(array_unique(array_merge(self::STAFF_ROLES, $slugs)));
                }
            }
        } catch (\Throwable) {
            // Fall back to static roles if table is unavailable during migration
        }

        return self::STAFF_ROLES;
    }

    public static function getRoleMatrix(string $roleSlug): ?array
    {
        try {
            if (Schema::hasTable('roles')) {
                $role = Role::query()->where('slug', $roleSlug)->first();
                if ($role && is_array($role->permissions)) {
                    return $role->permissions;
                }
            }
        } catch (\Throwable) {
            // Ignore and fall back
        }

        return null;
    }

    public static function allowedTabKeys(string $roleSlug): array
    {
        if ($roleSlug === 'admin') {
            return self::ROLE_PERMISSIONS['admin'];
        }

        $matrix = self::getRoleMatrix($roleSlug);
        if (! $matrix) {
            return self::ROLE_PERMISSIONS[$roleSlug] ?? ['overview'];
        }

        $map = [
            'overview' => 'overview',
            'poc_requests' => 'poc',
            'contact_messages' => 'contacts',
            'resources' => 'resources',
            'use_cases' => 'use_cases',
            'partners' => 'partners',
            'testimonials' => 'testimonials',
            'faqs' => 'faqs',
            'layout' => 'layout',
            'footer' => 'footer',
            'settings' => 'settings',
            'users' => 'rbac',
            'roles' => 'rbac',
            'audit_logs' => 'audit_logs',
            'trash' => 'trash',
            'infrastructure' => 'infrastructure',
        ];

        $tabs = [];
        foreach ($map as $moduleKey => $tabKey) {
            if (! empty($matrix[$moduleKey]['view'])) {
                $tabs[] = $tabKey;
            }
        }

        return array_values(array_unique($tabs));
    }

    public static function hasModuleAccess(string $roleSlug, array $allowedRoles): bool
    {
        if ($roleSlug === 'admin' || in_array($roleSlug, $allowedRoles, true)) {
            return true;
        }

        // Allow custom roles whose matrix grants view access matching the route group
        $matrix = self::getRoleMatrix($roleSlug);
        if (! $matrix) {
            return false;
        }

        if (in_array('support', $allowedRoles, true)) {
            return ! empty($matrix['poc_requests']['view']) || ! empty($matrix['contact_messages']['view']);
        }
        if (in_array('editor', $allowedRoles, true)) {
            return ! empty($matrix['resources']['view'])
                || ! empty($matrix['use_cases']['view'])
                || ! empty($matrix['partners']['view'])
                || ! empty($matrix['testimonials']['view'])
                || ! empty($matrix['faqs']['view'])
                || ! empty($matrix['layout']['view'])
                || ! empty($matrix['footer']['view']);
        }

        return false;
    }

    public function handle(Request $request, Closure $next, string ...$allowedRoles): Response
    {
        $token = $request->bearerToken();

        if (! $token) {
            return response()->json(['message' => 'Chưa đăng nhập quản trị.'], 401);
        }

        $user = User::query()
            ->where('api_token', hash('sha256', $token))
            ->first();

        if (! $user) {
            return response()->json(['message' => 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn.'], 401);
        }

        if (! in_array($user->role, self::staffRoleSlugs(), true)) {
            return response()->json(['message' => 'Tài khoản không có quyền quản trị.'], 403);
        }

        if (! empty($allowedRoles) && ! self::hasModuleAccess($user->role, $allowedRoles)) {
            return response()->json([
                'message' => 'Vai trò của bạn không có quyền thực hiện thao tác này.',
            ], 403);
        }

        $request->setUserResolver(fn () => $user);

        return $next($request);
    }
}
