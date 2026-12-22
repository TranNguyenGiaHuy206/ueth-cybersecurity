<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StorePocRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        if (is_string($this->email)) {
            $this->merge([
                'email' => trim($this->email),
            ]);
        }

        if (is_string($this->full_name)) {
            $this->merge([
                'full_name' => trim($this->full_name),
            ]);
        }

        if (is_string($this->organization)) {
            $this->merge([
                'organization' => trim($this->organization),
            ]);
        }
    }

    public function rules(): array
    {
        return [
            'full_name' => ['required', 'string', 'max:150'],
            'organization' => ['required', 'string', 'max:200'],
            'email' => [
                'required',
                'string',
                'email:rfc,filter',
                'regex:/^[A-Za-z0-9._%+\-]+@(?:[A-Za-z0-9\-]+\.)+[A-Za-z]{2,}$/',
                'max:150',
            ],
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
            'email.email' => 'Địa chỉ email không đúng định dạng (ví dụ: ten@donvi.vn).',
            'email.regex' => 'Địa chỉ email không đúng định dạng (ví dụ: ten@donvi.vn).',
            'email.max' => 'Địa chỉ email không được vượt quá 150 ký tự.',
            'sector.required' => 'Vui lòng chọn lĩnh vực quan tâm.',
            'sector.in' => 'Lĩnh vực quan tâm không hợp lệ.',
            'consent_accepted.accepted' => 'Bạn cần đồng ý cho phép xử lý dữ liệu cá nhân.',
        ];
    }
}
