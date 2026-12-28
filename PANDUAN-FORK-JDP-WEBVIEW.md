# JDP WebView — panduan fork & build (GitHub Actions)

Source di zip ini = suprlogs v0.8.7 (Apache-2.0, LICENSE+NOTICE dipertahankan)
sudah dipatch 28 Des 2026:
- Nama aplikasi: **JDP WebView** (productName, judul, header, label Android)
- Versi naik: **0.8.8** (package.json, tauri.conf.json, Cargo.toml)
- Tombol kopi ☕ kanan atas: langsung membuka https://wa.me/6289516734347
  (pop-up QRIS tetap ada lewat menu Tentang; nomor konfirmasi QRIS juga
  diganti ke nomor yang sama)
- Logo: wajah biru mata hijau (ikon Tauri + mipmap Android + latar adaptif krem)
- Fix crash startup: meta-data `ProcessLifecycleInitializer` disuntikkan
  otomatis tiap build oleh `scripts/sync-android-resources.mjs` ke manifest
  hasil generate, berdampingan EmojiCompatInitializer.
- Identifier tetap `id.supr.suprlogs` supaya update menimpa instalasi lama
  (wajib signer/keystore yang sama dengan APK sebelumnya).

## Cara build di GitHub Actions
1. Buat repo baru di GitHub-mu (fork suprlearning/suprlogs atau repo kosong),
   lalu unggah isi zip ini (tanpa folder .git) ke branch utama.
2. Di repo: Settings → Secrets and variables → Actions, isi secrets keystore
   yang diminta workflow `.github/workflows/release.yml`
   Nama secrets-nya: ANDROID_KEYSTORE_BASE64, ANDROID_KEYSTORE_PASSWORD,
   ANDROID_KEY_ALIAS, ANDROID_KEY_PASSWORD. Secrets PRO_REPO* hanya untuk
   fitur pro upstream, boleh dikosongkan bila workflow tidak gagal karenanya.
   Pakai keystore yang sama dengan APK modifikasi 28 Des agar update tidak
   konflik tanda tangan. JANGAN unggah keystore ke repo.
3. Jalankan workflow: tab Actions → workflow release → Run workflow,
   pilih varian android release. Atau push tag versi (mis. v0.8.8).
4. Unduh artifact APK (universal / arm64) dari hasil run.
5. Verifikasi sebelum sebar: install di HP, buka aplikasi (tidak crash),
   nama tampil "JDP WebView", ikon wajah biru, tombol kopi membuka WhatsApp.

Catatan: build lokal tidak dilakukan (toolchain Android/Rust/Go tidak ada di VM).
