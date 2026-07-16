<?php

namespace App\Http\Requests\Link;

use Illuminate\Foundation\Http\FormRequest;

class StoreLinkRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'folder_id' => ['required', 'integer', 'exists:folders,id'],
            'nama_link' => ['required', 'string', 'max:255'],
            'url_drive' => [
                'required',
                'string',
                'max:2048',
                'url',
                'regex:/^https:\/\/drive\.google\.com\//i',
            ],
        ];
    }

    public function messages(): array
    {
        return [
            'folder_id.required' => 'Folder wajib dipilih.',
            'folder_id.exists' => 'Folder tidak valid.',
            'nama_link.required' => 'Nama link tidak boleh kosong.',
            'url_drive.required' => 'URL Google Drive tidak boleh kosong.',
            'url_drive.url' => 'URL harus valid.',
            'url_drive.regex' => 'URL harus berupa tautan Google Drive (https://drive.google.com/...).',
        ];
    }
}
