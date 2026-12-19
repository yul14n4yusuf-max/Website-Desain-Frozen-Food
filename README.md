# FROSTA Frozen Food Store

## Menjalankan
1. Ekstrak folder proyek.
2. Buka folder ini di Visual Studio Code.
3. Jalankan `index.html` dengan ekstensi Live Server.

## Menu Admin (demo)
Klik menu **Admin** di header, tepat di sebelah kiri tombol **Keranjang**. Login tampil sebagai jendela modal di halaman yang sama (bukan halaman admin terpisah). Akun demo: username `admin`, password `frosta123`. Dashboard menampilkan pesanan yang tersimpan di browser yang sama dan memungkinkan admin mengubah status pesanan.

## Catatan keamanan penting
Login admin ini hanya simulasi front-end menggunakan JavaScript dan `sessionStorage` serta data pesanan menggunakan `localStorage`. Kredensial dapat dilihat dari kode sumber dan tidak aman untuk website publik. Sebelum dipublikasikan atau digunakan menerima pesanan sungguhan, pindahkan autentikasi, penyimpanan pesanan, dan pengelolaan status ke backend/database dengan password yang di-hash dan sesi server. Data localStorage hanya tersedia pada browser/perangkat yang sama.


Logo pada header telah diganti menggunakan file logo-frosta.png dari paket logo terbaru. Desain dan fungsi lainnya dipertahankan.
