<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class AdminUploadController extends Controller
{
    public function uploadImage(Request $request): JsonResponse
    {
        $request->validate([
            'image' => ['required', 'file', 'mimes:jpg,jpeg,png,webp,gif,svg', 'max:5120'],
        ], [
            'image.required' => 'Vui lòng chọn tệp hình ảnh.',
            'image.mimes' => 'Chỉ hỗ trợ ảnh định dạng JPG, PNG, WEBP, GIF hoặc SVG.',
            'image.max' => 'Kích thước ảnh tối đa 5MB.',
        ]);

        $file = $request->file('image');
        $extension = strtolower($file->getClientOriginalExtension() ?: 'png');
        $filename = Str::uuid()->toString() . '.' . $extension;

        $destination = public_path('uploads/resources');
        if (! is_dir($destination)) {
            mkdir($destination, 0755, true);
        }

        $file->move($destination, $filename);

        return response()->json([
            'message' => 'Tải ảnh lên thành công.',
            'url' => url('uploads/resources/' . $filename),
            'path' => '/uploads/resources/' . $filename,
        ], 201);
    }
}
