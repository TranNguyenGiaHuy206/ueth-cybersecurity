<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Middleware\AdminTokenAuth;
use App\Models\User;
use App\Support\ActivityLogger;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class AdminAuthController extends Controller
{
    private function formatUser(User $user): array
    {
        return [
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'role' => $user->role,
            'organization' => $user->organization,
            'permissions' => AdminTokenAuth::allowedTabKeys($user->role),
            'permissions_matrix' => AdminTokenAuth::getRoleMatrix($user->role),
        ];
    }

    public function login(Request $request): JsonResponse
    {
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required', 'string'],
        ]);

        $user = User::query()->where('email', $credentials['email'])->first();

        if (! $user || ! Hash::check($credentials['password'], $user->password)) {
            return response()->json([
                'message' => 'Email hoặc mật khẩu quản trị không đúng.',
            ], 401);
        }

        if (! in_array($user->role, AdminTokenAuth::staffRoleSlugs(), true)) {
            return response()->json([
                'message' => 'Tài khoản này không có quyền truy cập trang quản trị.',
            ], 403);
        }

        $plainToken = Str::random(64);
        $user->forceFill([
            'api_token' => hash('sha256', $plainToken),
        ])->save();

        $request->setUserResolver(fn () => $user);
        ActivityLogger::log($request, 'admin.login', "Đăng nhập trang quản trị: {$user->email}", 'user', $user->id);

        return response()->json([
            'token' => $plainToken,
            'user' => $this->formatUser($user),
        ]);
    }

    public function me(Request $request): JsonResponse
    {
        return response()->json([
            'user' => $this->formatUser($request->user()),
        ]);
    }

    public function logout(Request $request): JsonResponse
    {
        $user = $request->user();
        if ($user) {
            ActivityLogger::log($request, 'admin.logout', "Đăng xuất trang quản trị: {$user->email}", 'user', $user->id);
            $user->forceFill(['api_token' => null])->save();
        }

        return response()->json(['message' => 'Đã đăng xuất thành công.']);
    }
}
