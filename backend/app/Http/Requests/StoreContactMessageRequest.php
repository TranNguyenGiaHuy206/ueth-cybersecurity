<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreContactMessageRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        $merged = [];
        foreach (['full_name', 'email', 'phone', 'message'] as $field) {
            if (is_string($this->{$field})) {
                $merged[$field] = trim($this->{$field});
            }
        }
        if ($merged) {
            $this->merge($merged);
        }
    }

    public function rules(): array
    {
        return [
            'full_name' => ['required', 'string', 'max:150'],
            'email' => [
                'required',
                'string',
                'email:rfc,filter',
                'regex:/^[A-Za-z0-9._%+\-]+@(?:[A-Za-z0-9\-]+\.)+[A-Za-z]{2,}$/',
                'max:150',
            ],
            'phone' => ['nullable', 'string', 'max:30', 'regex:/^[0-9+\-\s().]{8,20}$/'],
            'subject' => ['required', 'in:pricing,partnership,support,other'],
            'message' => ['required', 'string', 'min:10', 'max:3000'],
        ];
    }

    public function messages(): array
    {
        return [
            'full_name.required' => 'Vui lòng nhập họ và tên.',
            'email.required' => 'Vui lòng nhập email liên hệ.',
            'email.email' => 'Địa chỉ email không đúng định dạng (ví dụ: ten@donvi.vn).',
            'email.regex' => 'Địa chỉ email không đúng định dạng (ví dụ: ten@donvi.vn).',
            'phone.regex' => 'Số điện thoại không hợp lệ.',
            'subject.required' => 'Vui lòng chọn chủ đề liên hệ.',
            'subject.in' => 'Chủ đề liên hệ không hợp lệ.',
            'message.required' => 'Vui lòng nhập nội dung tin nhắn.',
            'message.min' => 'Nội dung tin nhắn cần ít nhất 10 ký tự.',
        ];
    }
}
