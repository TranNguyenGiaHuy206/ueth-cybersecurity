<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Role;
use App\Support\ActivityLogger;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class AdminRoleController extends Controller
{
    public const MODULES = [
        ['key' => 'overview', 'label' => 'Tổng quan & Biểu đồ'],
        ['key' => 'poc_requests', 'label' => 'Đơn đăng ký tư vấn & PoC'],
        ['key' => 'contact_messages', 'label' => 'Tin nhắn liên hệ'],
        ['key' => 'resources', 'label' => 'Tài nguyên & Tin tức'],
        ['key' => 'use_cases', 'label' => 'Ca ứng dụng thực tế'],
        ['key' => 'partners', 'label' => 'Khách hàng & Đối tác'],
        ['key' => 'testimonials', 'label' => 'Phản hồi khách hàng'],
        ['key' => 'faqs', 'label' => 'Câu hỏi thường gặp (FAQ)'],
        ['key' => 'layout', 'label' => 'Bố cục Trang chủ'],
        ['key' => 'footer', 'label' => 'Menu Chân trang (Footer)'],
        ['key' => 'settings', 'label' => 'Cài đặt hệ thống'],
        ['key' => 'users', 'label' => 'Tài khoản nhân viên'],
        ['key' => 'roles', 'label' => 'Vai trò & Phân quyền'],
        ['key' => 'audit_logs', 'label' => 'Nhật ký hoạt động'],
        ['key' => 'trash', 'label' => 'Thùng rác'],
        ['key' => 'infrastructure', 'label' => 'Hạ tầng & Sao lưu'],
    ];

    public const ACTIONS = ['view', 'create', 'update', 'delete'];

    public static function fullMatrix(bool $value = true): array
    {
        $matrix = [];
        foreach (self::MODULES as $m) {
            $matrix[$m['key']] = [
                'view' => $value,
                'create' => $value,
                'update' => $value,
                'delete' => $value,
            ];
        }
        return $matrix;
    }

    public function index(): JsonResponse
    {
        return response()->json([
            'data' => Role::query()->orderBy('id')->get(),
            'modules' => self::MODULES,
            'actions' => self::ACTIONS,
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'slug' => ['nullable', 'string', 'max:50', 'unique:roles,slug'],
            'description' => ['nullable', 'string', 'max:300'],
            'permissions' => ['nullable', 'array'],
        ]);

        $slug = trim((string) ($validated['slug'] ?? ''));
        if ($slug === '') {
            $slug = Str::slug($validated['name'], '_');
        }
        if (Role::where('slug', $slug)->exists()) {
            $slug .= '_' . rand(10, 99);
        }

        $role = Role::create([
            'slug' => $slug,
            'name' => trim($validated['name']),
            'description' => trim((string) ($validated['description'] ?? '')),
            'permissions' => $validated['permissions'] ?? self::fullMatrix(false),
            'is_system' => false,
        ]);

        ActivityLogger::log($request, 'role.created', "Tạo vai trò mới: {$role->name} ({$role->slug})", 'role', $role->id);

        return response()->json([
            'message' => 'Đã tạo vai trò mới.',
            'data' => $role,
        ], 201);
    }

    public function update(Request $request, Role $role): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['sometimes', 'required', 'string', 'max:120'],
            'description' => ['nullable', 'string', 'max:300'],
            'permissions' => ['sometimes', 'required', 'array'],
        ]);

        if ($role->slug === 'admin' && isset($validated['permissions'])) {
            return response()->json([
                'message' => 'Vai trò Super Admin luôn có toàn quyền và được bảo vệ.',
            ], 422);
        }

        $updates = [];
        if (isset($validated['name'])) $updates['name'] = trim($validated['name']);
        if (array_key_exists('description', $validated)) $updates['description'] = trim((string) ($validated['description'] ?? ''));
        if (isset($validated['permissions'])) $updates['permissions'] = $validated['permissions'];

        $role->update($updates);

        ActivityLogger::log($request, 'role.updated', "Cập nhật phân quyền vai trò: {$role->name}", 'role', $role->id);

        return response()->json([
            'message' => 'Đã lưu phân quyền vai trò.',
            'data' => $role,
        ]);
    }

    public function destroy(Request $request, Role $role): JsonResponse
    {
        if ($role->is_system) {
            return response()->json([
                'message' => 'Không thể xóa vai trò mặc định của hệ thống.',
            ], 422);
        }

        $name = $role->name;
        $id = $role->id;
        $role->delete();

        ActivityLogger::log($request, 'role.deleted', "Xóa vai trò: {$name}", 'role', $id);

        return response()->json([
            'message' => 'Đã xóa vai trò.',
        ]);
    }
}
