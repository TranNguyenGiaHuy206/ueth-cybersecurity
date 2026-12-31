<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Middleware\AdminTokenAuth;
use App\Models\User;
use App\Support\ActivityLogger;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;

class AdminUserController extends Controller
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
            'created_at' => $user->created_at?->toISOString(),
        ];
    }

    public function index(): JsonResponse
    {
        $slugs = AdminTokenAuth::staffRoleSlugs();
        $users = User::query()
            ->whereIn('role', $slugs)
            ->orderBy('id')
            ->get()
            ->map(fn (User $u) => $this->formatUser($u));

        $rolesMap = [];
        foreach ($slugs as $slug) {
            $rolesMap[$slug] = AdminTokenAuth::allowedTabKeys($slug);
        }

        return response()->json([
            'data' => $users,
            'roles' => $rolesMap,
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email:rfc,filter', 'max:150', 'unique:users,email'],
            'password' => ['required', 'string', 'min:6', 'max:100'],
            'role' => ['required', Rule::in(AdminTokenAuth::staffRoleSlugs())],
            'organization' => ['nullable', 'string', 'max:200'],
        ], [
            'email.unique' => 'Email này đã tồn tại trong hệ thống.',
            'password.min' => 'Mật khẩu cần tối thiểu 6 ký tự.',
        ]);

        $user = User::create([
            'name' => trim($validated['name']),
            'email' => strtolower(trim($validated['email'])),
            'password' => Hash::make($validated['password']),
            'role' => $validated['role'],
            'organization' => trim((string) ($validated['organization'] ?? '')) ?: 'UTEH Digital Secure',
        ]);

        ActivityLogger::log($request, 'user.created', "Tạo tài khoản nhân viên: {$user->name} ({$user->role})", 'user', $user->id);

        return response()->json([
            'message' => 'Đã tạo tài khoản phân quyền mới.',
            'data' => $this->formatUser($user),
        ], 201);
    }

    public function update(Request $request, User $user): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['sometimes', 'required', 'string', 'max:120'],
            'role' => ['sometimes', 'required', Rule::in(AdminTokenAuth::staffRoleSlugs())],
            'password' => ['nullable', 'string', 'min:6', 'max:100'],
            'organization' => ['nullable', 'string', 'max:200'],
        ]);

        if (
            isset($validated['role']) &&
            $user->id === $request->user()->id &&
            $validated['role'] !== 'admin'
        ) {
            return response()->json([
                'message' => 'Không thể tự hạ quyền Super Admin của chính bạn.',
            ], 422);
        }

        $updates = [];
        if (isset($validated['name'])) $updates['name'] = trim($validated['name']);
        if (isset($validated['role'])) $updates['role'] = $validated['role'];
        if (array_key_exists('organization', $validated)) {
            $updates['organization'] = $validated['organization'];
        }
        if (! empty($validated['password'])) {
            $updates['password'] = Hash::make($validated['password']);
        }

        $user->update($updates);
        ActivityLogger::log($request, 'user.updated', "Cập nhật tài khoản: {$user->name} (vai trò: {$user->role})", 'user', $user->id);

        return response()->json([
            'message' => 'Đã cập nhật tài khoản phân quyền.',
            'data' => $this->formatUser($user),
        ]);
    }

    public function destroy(Request $request, User $user): JsonResponse
    {
        if ($user->id === $request->user()->id) {
            return response()->json([
                'message' => 'Không thể tự xóa tài khoản đang đăng nhập.',
            ], 422);
        }

        $name = $user->name;
        $id = $user->id;
        $user->delete();
        ActivityLogger::log($request, 'user.deleted', "Xóa tài khoản nhân viên: {$name}", 'user', $id);

        return response()->json([
            'message' => 'Đã xóa tài khoản quản trị.',
        ]);
    }
}
