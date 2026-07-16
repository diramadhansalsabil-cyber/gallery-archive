<?php

namespace Database\Seeders;

use App\Models\Admin;
use App\Models\Folder;
use App\Models\LinkFoto;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        Admin::query()->updateOrCreate(
            ['username' => 'admin'],
            ['password' => Hash::make('admin123')]
        );

        $folders = [
            [
                'nama_folder' => 'Dokumentasi Acara',
                'deskripsi' => 'Kumpulan dokumentasi foto acara resmi.',
                'links' => [
                    ['nama_link' => 'Foto Hari Pertama', 'url_drive' => 'https://drive.google.com/drive/folders/1aBcDeFgHiJkLmNoPqRsTuVwXyZ123456'],
                    ['nama_link' => 'Foto Hari Kedua', 'url_drive' => 'https://drive.google.com/drive/folders/2bCdEfGhIjKlMnOpQrStUvWxYz234567'],
                    ['nama_link' => 'Foto Penutupan', 'url_drive' => 'https://drive.google.com/drive/folders/3cDeFgHiJkLmNoPqRsTuVwXyZa345678'],
                ],
            ],
            [
                'nama_folder' => 'Pelatihan',
                'deskripsi' => 'Dokumentasi kegiatan pelatihan karyawan.',
                'links' => [
                    ['nama_link' => 'Batch 1', 'url_drive' => 'https://drive.google.com/drive/folders/4dEfGhIjKlMnOpQrStUvWxYzAb456789'],
                    ['nama_link' => 'Batch 2', 'url_drive' => 'https://drive.google.com/drive/folders/5eFgHiJkLmNoPqRsTuVwXyZaBc567890'],
                ],
            ],
            [
                'nama_folder' => 'Kegiatan Kantor',
                'deskripsi' => 'Arsip foto kegiatan rutin kantor.',
                'links' => [
                    ['nama_link' => 'Januari', 'url_drive' => 'https://drive.google.com/drive/folders/6fGhIjKlMnOpQrStUvWxYzAbCd678901'],
                    ['nama_link' => 'Februari', 'url_drive' => 'https://drive.google.com/drive/folders/7gHiJkLmNoPqRsTuVwXyZaBcDe789012'],
                    ['nama_link' => 'Maret', 'url_drive' => 'https://drive.google.com/drive/folders/8hIjKlMnOpQrStUvWxYzAbCdEf890123'],
                ],
            ],
        ];

        foreach ($folders as $folderData) {
            $links = $folderData['links'];
            unset($folderData['links']);

            $folder = Folder::query()->updateOrCreate(
                ['nama_folder' => $folderData['nama_folder']],
                ['deskripsi' => $folderData['deskripsi']]
            );

            foreach ($links as $link) {
                LinkFoto::query()->updateOrCreate(
                    [
                        'folder_id' => $folder->id,
                        'nama_link' => $link['nama_link'],
                    ],
                    ['url_drive' => $link['url_drive']]
                );
            }
        }
    }
}
