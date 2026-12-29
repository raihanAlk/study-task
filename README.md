# StudyTask

Aplikasi manajemen tugas belajar yang dibangun sebagai proyek praktik untuk memahami dasar pengembangan web (alur HTTP, *routing*, validasi, sesi/cookie, dan *state management*) menggunakan **Laravel**, **Inertia.js**, **React**, dan **TypeScript** dengan *styling* **Tailwind CSS**.

## Tech Stack

- **Backend:** Laravel (`TaskController`, Eloquent Model & Migration, `HandleInertiaRequests`)
- **Frontend Bridge:** Inertia.js (`@inertiajs/react` & `inertia-laravel`)
- **UI & Bahasa:** React + TypeScript (`.tsx`)
- **Styling & Bundler:** Tailwind CSS + Vite (`vite.config.js`, `resources/css/app.css`)

## Fokus Pembelajaran

1. **Alur Web & HTTP:** Memahami siklus *request/response*, *status code* (termasuk *redirect* setelah aksi tulis dan validasi gagal), *cookie/CSRF*, serta inspeksi *Network tab* di browser.
2. **Frontend & State Management:** Membedakan data *props* dari server dengan *state* lokal UI (input form, filter/pencarian, status *processing* saat mengirim form, dan pesan *error* validasi).
3. **Integrasi Laravel + Inertia + TypeScript:** Menghubungkan `Inertia::render(...)` ke komponen halaman di `resources/js/Pages/` melalui `resources/js/app.tsx` dan `resources/views/app.blade.php`.

## Struktur File Utama

- `app/Http/Controllers/TaskController.php` — Mengelola daftar tugas (`index`), tambah tugas (`store`), ubah status selesai (`update`), dan hapus tugas (`destroy`).
- `app/Models/Task.php` — Model Eloquent dan *casting* atribut tugas.
- `database/migrations/*_create_tasks_table.php` — Skema tabel `tasks`.
- `bootstrap/app.php` — Registrasi *middleware* `HandleInertiaRequests` pada *web middleware group*.
- `resources/views/app.blade.php` — *Root template* Blade yang memuat aset Vite dan *mount point* `@inertia`.
- `resources/js/app.tsx` — *Entry point* React + Inertia dengan *page resolver* `.tsx`.
- `resources/js/Pages/` — Komponen halaman Inertia (seperti `Tasks/Index.tsx`).
- `tsconfig.json` — Konfigurasi TypeScript untuk JSX/TSX dan tipe Vite.

## Cara Menjalankan di Lokal

1. **Install dependensi PHP & Node.js:**
   ```bash
   composer install
   npm install
