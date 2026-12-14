# PANDUAN DEPLOYMENT & PUBLISH WEBSITE
## MA RAUDLATUT THOLIBIN PAKIS TAYU PATI

Dokumen ini berisi panduan teknis langkah demi langkah untuk mempublikasikan website resmi dan CMS MA Raudlatut Tholibin agar dapat diakses oleh publik, siswa, wali santri, dan masyarakat luas.

---

### METODE 1: PUBLISH LANGSUNG DARI GOOGLE AI STUDIO (PALING CEPAT & PRAKTIS)

Aplikasi ini sudah terintegrasi secara otomatis dengan arsitektur Google Cloud Run.

1. **Klik Tombol "Share" / "Deploy" di Pojok Kanan Atas AI Studio:**
   - Pilih visibilitas **Public** atau **Unlisted**.
2. **Dapatkan URL Produksi Resmi:**
   - Link aplikasi Anda langsung aktif di Cloud Run, siap dibagikan ke media sosial, grup WhatsApp, atau brosur madrasah.
3. **Gratis & Skalabilitas Otomatis:**
   - Tidak memerlukan sewa server tambahan; server Google mengelola beban pengunjung dan sertifikat SSL HTTPS otomatis.

---

### METODE 2: MENGHUBUNGKAN KE DOMAIN RESMI MADRASAH (`ma.robinpakis.sch.id`)

Jika Anda ingin website ini tampil di domain resmi madrasah:

1. **Masuk ke Pengelola DNS Domain (cPanel / Cloudflare / Registrar Domain):**
   - Buka menu **DNS Zone Editor**.
2. **Tambahkan Rekord CNAME atau A Record:**
   - Jika diarahkan ke Cloud Run: Tambahkan Custom Domain mapping di Google Cloud Console -> Cloud Run.
   - Atau arahkan CNAME `www` ke hostname Cloud Run yang disediakan.
3. **Verifikasi Kepemilikan Domain:**
   - Masukkan kode TXT verifikasi Google Search Console / Cloud Console.
4. **Aktifkan HTTPS / SSL:**
   - SSL otomatis diterbitkan tanpa biaya (gratis).

---

### METODE 3: DEPLOY KE SERVER VPS MANDIRI (UBUNTU / DEBIAN + NGINX + PM2)

Jika madrasah memiliki server sendiri di sekolah atau sewa VPS (misal: IDCloudHost, Niagahoster, DomaiNesia):

#### 1. Persiapan Server
Pastikan Node.js versi 20+ dan npm sudah terpasang di VPS:
```bash
sudo apt update
sudo apt install -y curl git nginx
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
sudo npm install -g pm2
```

#### 2. Unggah / Clone Source Code ke Server
```bash
cd /var/www
git clone <URL_REPOSITORY_ANDA> ma-robin-web
cd ma-robin-web
npm install
```

#### 3. Jalankan Build Produksi
```bash
npm run build
```
Perintah ini akan menghasilkan direktori `/dist` yang berisi kode frontend teroptimasi tinggi.

#### 4. Jalankan Server Menggunakan PM2 (Agar Selalu Aktif 24 Jam)
```bash
pm2 start "npm run start" --name "ma-robin-cms"
pm2 save
pm2 startup
```

#### 5. Konfigurasi Nginx Reverse Proxy
Buat file konfigurasi Nginx:
```bash
sudo nano /etc/nginx/sites-available/ma.robinpakis.sch.id
```
Isi dengan konfigurasi berikut:
```nginx
server {
    listen 80;
    server_name ma.robinpakis.sch.id www.ma.robinpakis.sch.id;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```
Aktifkan dan restart Nginx:
```bash
sudo ln -s /etc/nginx/sites-available/ma.robinpakis.sch.id /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

#### 6. Pasang SSL Gratis (Let's Encrypt Certbot)
```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d ma.robinpakis.sch.id -d www.ma.robinpakis.sch.id
```

---

### CHECKLIST SEBELUM GO-LIVE (PENTING)

1. **Ubah Kata Sandi Admin:**
   - Buka **Login Admin** (Kredensial bawaan: `admin` / `marobin2026`).
   - Masuk ke menu **20. Akun & Password**.
   - Ubah password menjadi kata sandi baru yang kuat dan rahasia.

2. **Unduh Salinan Cadangan (Backup Data):**
   - Buka menu **21. Backup & Restore**.
   - Klik **Unduh File Cadangan (.json)** dan simpan di Google Drive / flashdisk admin madrasah.

3. **Verifikasi Nomor Kontak & Tautan PMBM:**
   - Periksa nomor WhatsApp panitia PMBM di menu **Pengaturan Website**.
   - Pastikan URL pendaftaran online sudah sesuai dengan alur penerimaan santri baru tahun ajaran 2026/2027.

4. **Daftarkan ke Google Search Console:**
   - Buka [search.google.com/search-console](https://search.google.com/search-console).
   - Masukkan sitemap: `https://ma.robinpakis.sch.id/sitemap.xml`.
