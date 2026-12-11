<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StorePocRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'full_name' => ['required', 'string', 'max:150'],
            'organization' => ['required', 'string', 'max:200'],
            'email' => ['required', 'email', 'max:150'],
            'sector' => ['required', 'in:police,health,cyber'],
            'consent_accepted' => ['accepted'],
        ];
    }

    public function messages(): array
    {
        return [
            'full_name.required' => 'Vui lòng nhập họ và tên.',
            'organization.required' => 'Vui lòng nhập tên đơn vị.',
            'email.required' => 'Vui lòng nhập email công tác.',
            'email.email' => 'Địa chỉ email không hợp lệ.',
            'sector.required' => 'Vui lòng chọn lĩnh vực quan tâm.',
            'sector.in' => 'Lĩnh vực quan tâm không hợp lệ.',
            'consent_accepted.accepted' => 'Bạn cần đồng ý cho phép xử lý dữ liệu cá nhân.',
        ];
    }
}
