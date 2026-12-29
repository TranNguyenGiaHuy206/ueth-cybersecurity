<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Middleware\AdminTokenAuth;
use App\Models\User;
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
            'permissions' => AdminTokenAuth::ROLE_PERMISSIONS[$user->role] ?? [],
            'created_at' => $user->created_at?->toISOString(),
        ];
    }

    public function index(): JsonResponse
    {
        $users = User::query()
            ->whereIn('role', AdminTokenAuth::STAFF_ROLES)
            ->orderBy('id')
            ->get()
            ->map(fn (User $u) => $this->formatUser($u));

        return response()->json([
            'data' => $users,
            'roles' => AdminTokenAuth::ROLE_PERMISSIONS,
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email:rfc,filter', 'max:150', 'unique:users,email'],
            'password' => ['required', 'string', 'min:6', 'max:100'],
            'role' => ['required', Rule::in(AdminTokenAuth::STAFF_ROLES)],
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

        return response()->json([
            'message' => 'Đã tạo tài khoản phân quyền mới.',
            'data' => $this->formatUser($user),
        ], 201);
    }

    public function update(Request $request, User $user): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['sometimes', 'required', 'string', 'max:120'],
            'role' => ['sometimes', 'required', Rule::in(AdminTokenAuth::STAFF_ROLES)],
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

        $user->delete();

        return response()->json([
            'message' => 'Đã xóa tài khoản quản trị.',
        ]);
    }
}
