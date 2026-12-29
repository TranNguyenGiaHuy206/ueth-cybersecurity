<?php

namespace App\Http\Middleware;

use App\Models\User;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class AdminTokenAuth
{
    public const STAFF_ROLES = ['admin', 'editor', 'support'];

    public const ROLE_PERMISSIONS = [
        'admin' => ['overview', 'poc', 'contacts', 'resources', 'partners', 'layout', 'rbac', 'settings'],
        'editor' => ['overview', 'resources', 'partners', 'layout'],
        'support' => ['overview', 'poc', 'contacts'],
    ];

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

        if (! in_array($user->role, self::STAFF_ROLES, true)) {
            return response()->json(['message' => 'Tài khoản không có quyền quản trị.'], 403);
        }

        if (! empty($allowedRoles) && ! in_array($user->role, $allowedRoles, true)) {
            return response()->json([
                'message' => 'Vai trò của bạn không có quyền thực hiện thao tác này.',
            ], 403);
        }

        $request->setUserResolver(fn () => $user);

        return $next($request);
    }
}
