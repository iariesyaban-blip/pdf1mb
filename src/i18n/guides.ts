// Guides / articles. Each guide exists in English (/guides/<slug>/) and
// Indonesian (/id/guides/<slug>/). The same slug is used for both languages so
// the sitemap and hreflang links pair them up.
//
// h1: wrap the highlighted words in *stars* (shown in blue), like the tool pages.
// html: the article body. Use tool(lang, 'compress-pdf') to link to a tool.
import { href, type Lang } from './ui';

export interface GuideText {
  title: string; // <title>
  description: string; // meta description, also shown on the guide list
  h1: string;
  html: string;
  cta: string; // text of the button that opens the main tool
}
export interface Guide {
  slug: string;
  published: string; // YYYY-MM-DD
  updated: string; // YYYY-MM-DD
  tool: string; // main tool slug (the big button)
  related: string[]; // other tool slugs this guide mentions; the guide is listed on those tool pages too
  text: Record<Lang, GuideText>;
}

const a = (lang: Lang, slug: string, label: string) => `<a href="${href(lang, slug)}">${label}</a>`;

export const GUIDES: Guide[] = [
  // ------------------------------------------------------------------ CPNS (ID) / strict size limits (EN)
  {
    slug: 'compress-pdf-to-200kb',
    published: '2026-12-05',
    updated: '2026-12-05',
    tool: 'compress-pdf',
    related: ['compress-image', 'heic-to-jpg', 'pdf-to-jpg', 'delete-pdf-pages'],
    text: {
      id: {
        title: 'Cara Kompres PDF untuk Daftar CPNS (200KB–800KB) Lewat HP | pdf1mb',
        description:
          'Panduan mengecilkan scan ijazah, transkrip dan dokumen CPNS ke 200KB, 500KB atau 800KB langsung dari HP. Gratis, tanpa aplikasi, file tidak diunggah.',
        h1: 'Cara kompres PDF untuk *daftar CPNS*',
        cta: 'Buka Kompres PDF',
        html: `
<p>Saat daftar CPNS di SSCASN, banyak pelamar tertahan bukan karena syaratnya kurang, tapi karena file-nya kebesaran. Hasil scan ijazah dari HP bisa 3 sampai 5MB, padahal batasnya hanya ratusan KB. Panduan ini menunjukkan cara mengecilkan PDF sampai pas dengan batas, langsung dari HP, tanpa memasang aplikasi dan tanpa mengirim dokumen pribadimu ke server orang lain.</p>

<h2>Batas ukuran yang sering dipakai</h2>
<p>Setiap instansi menetapkan aturannya sendiri, jadi selalu baca pengumuman resmi instansi yang kamu lamar. Sebagai gambaran, pada seleksi CPNS 2024 banyak instansi memakai batas seperti ini:</p>
<div class="table-wrap"><table>
<thead><tr><th>Dokumen</th><th>Format</th><th>Ukuran maksimal</th></tr></thead>
<tbody>
<tr><td>KTP elektronik</td><td>JPG</td><td>200 KB</td></tr>
<tr><td>Pas foto latar merah</td><td>JPG</td><td>200 KB</td></tr>
<tr><td>Swafoto</td><td>JPG</td><td>200 KB</td></tr>
<tr><td>Ijazah asli</td><td>PDF</td><td>800 KB</td></tr>
<tr><td>Transkrip nilai</td><td>PDF</td><td>500 KB</td></tr>
<tr><td>Surat lamaran / pernyataan</td><td>PDF</td><td>300 KB</td></tr>
<tr><td>Dokumen pendukung lain</td><td>PDF</td><td>800 KB</td></tr>
</tbody>
</table></div>
<p>Perhatikan juga formatnya. KTP dan pas foto biasanya harus JPG, sedangkan ijazah dan transkrip harus PDF. File yang diunggah ke kolom dengan format yang salah akan ditolak, walaupun ukurannya sudah pas.</p>

<h2>Langkah mengompres PDF</h2>
<ol>
<li>Buka ${a('id', 'compress-pdf', 'Kompres PDF')} di Chrome atau Safari di HP kamu.</li>
<li>Ketuk kotak unggah dan pilih PDF scan ijazah atau transkrip. File tetap di HP, tidak dikirim ke mana pun.</li>
<li>Geser penggeser “Ukuran file maksimal” ke batas yang diminta. Untuk batas 800KB pilih <strong>750 KB</strong>, untuk 500KB pilih <strong>500 KB</strong>, untuk 300KB pilih <strong>300 KB</strong>. Sedikit di bawah batas lebih aman.</li>
<li>Ketuk “Kompres PDF”, lalu “Unduh”.</li>
<li>Buka hasilnya dan perbesar bagian nomor ijazah, nama dan tanda tangan. Pastikan semuanya masih terbaca jelas.</li>
</ol>

<h2>Kalau hasilnya masih kebesaran</h2>
<p>Mode bawaan, <strong>Otomatis</strong>, berusaha menjaga teks tetap bisa disalin. Kalau target belum tercapai, buka “Pengaturan lanjutan” dan pilih <strong>Maksimal (paling kecil)</strong>. Mode ini mengubah tiap halaman menjadi gambar yang dikompres, sehingga hampir selalu bisa masuk ke 200KB. Untuk dokumen hasil scan, bedanya nyaris tidak terlihat.</p>
<p>Kalau PDF berisi halaman yang tidak diminta, misalnya halaman kosong dari scanner atau bagian belakang ijazah yang tidak perlu, buang dulu dengan ${a('id', 'delete-pdf-pages', 'Hapus Halaman PDF')}. Makin sedikit halaman, makin tajam hasilnya pada ukuran yang sama.</p>

<h2>Jangan terlalu kecil juga</h2>
<p>Banyak pelamar melaporkan SSCASN menolak file yang terlalu kecil, sekitar di bawah 100KB. Kalau hasil kompres terlalu buram atau terlalu kecil, pilih target yang lebih besar, misalnya 300KB atau 500KB, selama masih di bawah batas instansi.</p>

<h2>Hati-hati dengan e-Meterai</h2>
<p>Kalau dokumenmu harus diberi e-Meterai, <strong>kompres dulu, baru bubuhkan e-Meterai</strong>. Mengompres PDF yang sudah ber-e-Meterai bisa merusak tanda tangan digitalnya, sehingga dokumen dianggap tidak sah. Setelah e-Meterai dibubuhkan, jangan ubah file itu lagi.</p>

<h2>Pas foto, swafoto dan KTP dalam JPG</h2>
<p>Foto biasanya diminta dalam JPG maksimal 200KB. Alat ${a('id', 'compress-image', 'Kompres gambar')} bisa mengecilkan foto JPG, PNG atau HEIC dari iPhone ke 200KB, dan mengubah ukurannya kalau diminta, misalnya pas foto 3 × 4 cm. Kalau scan KTP kamu hanya ada dalam bentuk PDF, ubah dulu dengan ${a('id', 'pdf-to-jpg', 'PDF ke JPG')}.</p>

<h2>Tips nama file</h2>
<p>Pakai nama yang pendek dan jelas, tanpa simbol aneh, misalnya <code>ijazah_budi.pdf</code> atau <code>transkrip_budi.pdf</code>. Nama file yang terlalu panjang atau penuh simbol kadang membuat unggahan gagal.</p>

<h2>Kenapa tidak pakai situs kompres biasa?</h2>
<p>Kebanyakan situs kompres PDF mengunggah file ke server mereka. Untuk KTP, ijazah dan dokumen kependudukan, itu berisiko. pdf1mb memproses semuanya di dalam browser HP kamu, jadi dokumen tidak pernah keluar dari perangkatmu.</p>`,
      },
      en: {
        title: 'How to Compress a PDF to 200KB or 500KB for Online Forms | pdf1mb',
        description:
          'Shrink scanned documents to 200KB, 500KB or any limit for visa, university, government and job application forms. Free, works on your phone, no upload.',
        h1: 'Compress a PDF to *200KB or 500KB* for online forms',
        cta: 'Open Compress PDF',
        html: `
<p>Visa applications, university admissions, government service portals and job sites often accept only very small files, sometimes 200KB or 500KB per document. A phone scan of a passport page or a certificate is usually 2 to 5MB. This guide shows how to shrink a PDF to an exact limit right on your phone or computer, without installing an app and without sending personal documents to someone else’s server.</p>

<h2>Which target to choose</h2>
<p>Always use the limit written next to the upload box or in the official instructions. Then pick the nearest size on the slider that is <strong>at or just under</strong> that limit:</p>
<div class="table-wrap"><table>
<thead><tr><th>Limit on the form</th><th>Choose on the slider</th></tr></thead>
<tbody>
<tr><td>100 KB</td><td>100 KB</td></tr>
<tr><td>200 KB</td><td>200 KB</td></tr>
<tr><td>300 KB</td><td>300 KB</td></tr>
<tr><td>500 KB</td><td>500 KB</td></tr>
<tr><td>800 KB</td><td>750 KB</td></tr>
<tr><td>1 MB</td><td>1 MB</td></tr>
<tr><td>2 MB</td><td>2 MB</td></tr>
</tbody>
</table></div>
<p>Check the format as well as the size. Many forms want photos as JPG and documents as PDF. A file in the wrong format is rejected even when its size is fine.</p>

<h2>Step by step</h2>
<ol>
<li>Open ${a('en', 'compress-pdf', 'Compress PDF')} in your browser, on a phone or a computer.</li>
<li>Tap the upload box and pick your PDF. The file stays on your device.</li>
<li>Move the “Maximum file size” slider to the target from the table above.</li>
<li>Tap “Compress PDF”, then “Download”.</li>
<li>Open the result and zoom in on names, numbers, dates and signatures to make sure everything is still readable.</li>
</ol>

<h2>If the file is still too big</h2>
<p>The default <strong>Automatic</strong> mode tries to keep the text selectable. If the target is not reached, open “Advanced settings” and choose <strong>Maximum (smallest file)</strong>. It turns every page into a compressed image and almost always fits into 200KB. For scanned documents you will barely see a difference.</p>
<p>If the PDF contains pages you do not need, such as blank pages from the scanner or the back of a certificate, remove them first with ${a('en', 'delete-pdf-pages', 'Delete PDF Pages')}. Fewer pages means a sharper result at the same size.</p>

<h2>Not too small, either</h2>
<p>Some portals also reject files that are too small or too blurry to read, and an officer who cannot read your document may reject the application. If the result looks fuzzy, pick a larger target that is still under the limit.</p>

<h2>Compress before you sign</h2>
<p>If a document needs a digital signature, <strong>compress it first and sign it afterwards</strong>. Changing a signed PDF breaks the signature, and the document may no longer be accepted as valid.</p>

<h2>Photos in JPG</h2>
<p>Passport-style photos are often required as JPG under a size limit. ${a('en', 'compress-image', 'Compress image')} shrinks JPG, PNG or iPhone HEIC photos to 200KB, and can resize them to an exact size such as 3 × 4 cm. If a scan only exists as a PDF, convert it with ${a('en', 'pdf-to-jpg', 'PDF to JPG')}.</p>

<h2>Keep file names short</h2>
<p>Use short names without unusual symbols, such as <code>passport_jane_doe.pdf</code>. Very long names or special characters sometimes make uploads fail.</p>

<h2>Why not use any compressor?</h2>
<p>Most online compressors upload your file to their servers. For passports, ID cards and certificates that is a real risk. pdf1mb does all the work inside your browser, so your documents never leave your device.</p>`,
      },
    },
  },

  // ------------------------------------------------------------------ 1MB job application
  {
    slug: 'compress-pdf-to-1mb-job-application',
    published: '2026-12-05',
    updated: '2026-12-05',
    tool: 'compress-pdf',
    related: ['merge-pdf'],
    text: {
      id: {
        title: 'Cara Kompres PDF ke 1MB untuk Lamaran Kerja dan Beasiswa | pdf1mb',
        description:
          'Kecilkan CV, portofolio dan berkas lamaran ke 1MB tanpa membuat tulisan pecah. Tips agar CV tetap terbaca sistem ATS, plus cara menggabungkan berkas.',
        h1: 'Kompres PDF ke 1MB untuk *lamaran kerja*',
        cta: 'Buka Kompres PDF',
        html: `
<p>Situs lowongan kerja, formulir rekrutmen perusahaan dan portal beasiswa seperti LPDP sering membatasi ukuran file, biasanya 1MB atau 2MB per dokumen. Masalahnya, CV yang dibuat di Canva atau portofolio berisi banyak foto bisa berukuran 5MB lebih. Berikut cara mengecilkannya tanpa membuat CV kamu terlihat buram.</p>

<h2>Cara cepat: kompres ke 1MB</h2>
<ol>
<li>Buka ${a('id', 'compress-pdf', 'Kompres PDF')}.</li>
<li>Pilih file CV atau portofolio. Bisa beberapa file sekaligus.</li>
<li>Penggeser “Ukuran file maksimal” sudah berada di <strong>1 MB</strong>. Kalau portal meminta batas lain, geser ke angka itu.</li>
<li>Ketuk “Kompres PDF”. Kalau memilih beberapa file, kamu bisa mengunduh semuanya sekaligus dalam ZIP.</li>
</ol>

<h2>Jaga agar CV tetap bisa dibaca sistem ATS</h2>
<p>Banyak perusahaan menyaring lamaran dengan sistem ATS (Applicant Tracking System) yang membaca teks di dalam PDF. Kalau CV kamu berubah menjadi gambar, sistem ini tidak bisa membaca nama, pengalaman dan keahlianmu.</p>
<ul>
<li>Untuk CV, biarkan mode <strong>Otomatis</strong> atau pilih <strong>Ringan (teks tetap)</strong> di “Pengaturan lanjutan”. Keduanya mengecilkan foto di dalam PDF dan membiarkan teks tetap teks.</li>
<li>Pakai mode <strong>Maksimal</strong> hanya untuk dokumen hasil scan, seperti ijazah atau sertifikat, yang memang sudah berupa gambar.</li>
<li>Cara cek: buka PDF hasil kompres lalu coba blok atau salin satu kalimat. Kalau bisa disalin, teksnya masih terbaca oleh ATS.</li>
</ul>

<h2>Kenapa CV dari Canva sering besar?</h2>
<p>Foto profil, ikon dan latar belakang bergambar disimpan dalam resolusi tinggi. Saat mengunduh dari Canva, pilih format PDF Standar, bukan PDF Cetak, karena PDF Cetak memang dibuat untuk percetakan dan ukurannya jauh lebih besar. Setelah itu baru kompres di pdf1mb kalau masih di atas batas.</p>

<h2>Gabungkan berkas jadi satu file</h2>
<p>Ada lowongan yang hanya menyediakan satu kolom unggah untuk CV, ijazah, transkrip dan sertifikat. Gabungkan dulu semuanya dengan ${a('id', 'merge-pdf', 'Gabungkan PDF')}, lalu kompres hasil gabungannya ke 1MB atau 2MB. Urutan yang rapi biasanya: surat lamaran, CV, ijazah, transkrip, lalu sertifikat pendukung.</p>

<h2>Untuk beasiswa seperti LPDP</h2>
<p>Batas ukuran file beasiswa bisa berbeda untuk setiap kolom, dan pusat bantuan LPDP menyarankan mengompres PDF agar sesuai batas di aplikasi pendaftaran. Cek angka yang tertulis di setiap kolom unggah, lalu pilih target yang sedikit di bawahnya. Esai dan surat rekomendasi sebaiknya tetap berupa teks, jadi pakai mode Otomatis atau Ringan.</p>

<h2>Lampiran email</h2>
<p>Kalau melamar lewat email, berkas kecil lebih sopan dan lebih cepat dibuka di HP perekrut. Usahakan total lampiran di bawah 2 sampai 3MB, dan beri nama file yang jelas seperti <code>CV_Budi_Santoso_Akuntan.pdf</code>.</p>`,
      },
      en: {
        title: 'How to Compress a PDF to 1MB for Job and Scholarship Applications | pdf1mb',
        description:
          'Shrink your CV, portfolio and application documents to 1MB without blurry text. Keep your CV readable by ATS software, and combine files into one.',
        h1: 'Compress a PDF to 1MB for *job applications*',
        cta: 'Open Compress PDF',
        html: `
<p>Job boards, company application forms and scholarship portals often cap uploads at 1MB or 2MB per document. A CV designed in Canva, or a portfolio full of photos, can easily be 5MB or more. Here is how to make it fit without making your CV look blurry.</p>

<h2>The quick way: compress to 1MB</h2>
<ol>
<li>Open ${a('en', 'compress-pdf', 'Compress PDF')}.</li>
<li>Choose your CV or portfolio. You can pick several files at once.</li>
<li>The “Maximum file size” slider already sits at <strong>1 MB</strong>. If the portal asks for something else, move it to that number.</li>
<li>Tap “Compress PDF”. With several files you can download them all as one ZIP.</li>
</ol>

<h2>Keep your CV readable by ATS software</h2>
<p>Many employers filter applications with an Applicant Tracking System (ATS) that reads the text inside your PDF. If your CV is turned into a picture, the system cannot read your name, experience or skills.</p>
<ul>
<li>For a CV, keep <strong>Automatic</strong> mode, or choose <strong>Light (keeps text)</strong> under “Advanced settings”. Both shrink the photos inside the PDF and leave the text as text.</li>
<li>Use <strong>Maximum</strong> mode only for scanned documents, such as diplomas and certificates, that are already images.</li>
<li>To check, open the compressed PDF and try to select or copy a sentence. If you can copy it, an ATS can read it too.</li>
</ul>

<h2>Why are Canva CVs so large?</h2>
<p>Profile photos, icons and image backgrounds are stored at high resolution. When you download from Canva, choose PDF Standard rather than PDF Print. PDF Print is meant for printers and is much bigger. If the file is still over the limit, compress it here.</p>

<h2>Combine everything into one file</h2>
<p>Some job forms only have one upload field for your CV, diploma, transcript and certificates. Combine them with ${a('en', 'merge-pdf', 'Merge PDF')} first, then compress the merged file to 1MB or 2MB. A tidy order is: cover letter, CV, diploma, transcript, then supporting certificates.</p>

<h2>Scholarship portals</h2>
<p>Scholarship applications often have a different size limit for each field. Read the number shown next to each upload box and choose a target slightly below it. Essays and recommendation letters should stay as real text, so use Automatic or Light mode.</p>

<h2>Email attachments</h2>
<p>If you apply by email, small attachments open faster on a recruiter’s phone. Try to keep the total under 2 to 3MB, and use clear file names such as <code>CV_Jane_Doe_Accountant.pdf</code>.</p>`,
      },
    },
  },

  // ------------------------------------------------------------------ Merge
  {
    slug: 'how-to-merge-pdf-files',
    published: '2026-12-05',
    updated: '2026-12-05',
    tool: 'merge-pdf',
    related: ['jpg-to-pdf', 'compress-pdf', 'split-pdf'],
    text: {
      id: {
        title: 'Cara Menggabungkan PDF Jadi Satu File di HP dan Laptop | pdf1mb',
        description:
          'Gabungkan KTP, KK, ijazah dan sertifikat jadi satu PDF dengan urutan yang rapi. Gratis, tanpa aplikasi, langsung di browser HP atau laptop.',
        h1: 'Cara menggabungkan *PDF jadi satu*',
        cta: 'Buka Gabungkan PDF',
        html: `
<p>Banyak formulir hanya menyediakan satu kolom unggah, padahal dokumen yang diminta ada beberapa: KTP, KK, ijazah, transkrip dan sertifikat. Solusinya, gabungkan semuanya menjadi satu PDF. Di pdf1mb ini bisa dilakukan dari HP maupun laptop, tanpa aplikasi dan tanpa mengunggah dokumen ke server.</p>

<h2>Langkah menggabungkan PDF</h2>
<ol>
<li>Buka ${a('id', 'merge-pdf', 'Gabungkan PDF')}.</li>
<li>Pilih semua file PDF yang ingin digabung. Kalau ada yang tertinggal, pilih lagi lewat kotak unggah. File baru akan ditambahkan ke daftar.</li>
<li>Atur urutannya dengan tombol panah naik dan turun di setiap file. Urutan di daftar adalah urutan halaman di file akhir.</li>
<li>Ketuk “Gabungkan PDF”, lalu unduh hasilnya.</li>
</ol>

<h2>Dokumen masih berupa foto?</h2>
<p>Kalau KTP atau KK kamu berupa foto JPG, ubah dulu menjadi PDF dengan ${a('id', 'jpg-to-pdf', 'JPG ke PDF')}. Kamu bisa memilih ukuran halaman A4 dan margin agar hasilnya rapi saat dicetak. Setelah itu gabungkan bersama PDF lainnya.</p>

<h2>Urutan yang rapi untuk berkas lamaran</h2>
<p>Kalau instansi tidak menentukan urutan, susunan ini mudah diperiksa:</p>
<ol>
<li>Surat lamaran</li>
<li>CV atau daftar riwayat hidup</li>
<li>KTP dan KK</li>
<li>Ijazah dan transkrip nilai</li>
<li>Sertifikat, surat pengalaman kerja dan dokumen pendukung</li>
</ol>

<h2>Hasilnya terlalu besar?</h2>
<p>Menggabungkan file berarti ukurannya ikut dijumlahkan. Kalau hasilnya melebihi batas, kompres dengan ${a('id', 'compress-pdf', 'Kompres PDF')} dan pilih target seperti 1MB atau 2MB. Lebih baik menggabung dulu baru mengompres, supaya kualitas semua halaman seimbang.</p>

<h2>Butuh kebalikannya?</h2>
<p>Kalau kamu punya satu PDF besar dan hanya perlu beberapa halaman, misalnya hanya halaman nilai dari rapor, pakai ${a('id', 'split-pdf', 'Pisahkan PDF')} untuk mengambil halaman yang diperlukan.</p>

<h2>Tips</h2>
<ul>
<li>PDF yang dikunci kata sandi harus dibuka kuncinya dulu sebelum digabung.</li>
<li>Kalau ada halaman yang miring atau terbalik, perbaiki dulu dengan ${a('id', 'rotate-pdf', 'Putar PDF')}.</li>
<li>Semua proses terjadi di perangkatmu, jadi aman untuk dokumen kependudukan.</li>
</ul>`,
      },
      en: {
        title: 'How to Merge PDF Files into One on Phone or Computer | pdf1mb',
        description:
          'Combine your ID, diploma, transcript and certificates into one PDF in the right order. Free, no app, works in the browser on any phone or computer.',
        h1: 'How to merge *PDF files into one*',
        cta: 'Open Merge PDF',
        html: `
<p>Many online forms give you a single upload field, but ask for several documents: an ID, a diploma, a transcript and a few certificates. The answer is to combine them into one PDF. With pdf1mb you can do it on a phone or a computer, with no app and without uploading your documents to a server.</p>

<h2>How to merge PDFs</h2>
<ol>
<li>Open ${a('en', 'merge-pdf', 'Merge PDF')}.</li>
<li>Choose all the PDF files you want to combine. If you missed one, pick it from the upload box again and it is added to the list.</li>
<li>Put them in order with the up and down arrows next to each file. The order of the list is the page order of the final file.</li>
<li>Tap “Merge PDF” and download the result.</li>
</ol>

<h2>Some documents are photos?</h2>
<p>If your ID card or another document is a JPG photo, turn it into a PDF first with ${a('en', 'jpg-to-pdf', 'JPG to PDF')}. You can choose an A4 page size and a margin so it prints neatly. Then merge it with the other PDFs.</p>

<h2>A clear order for application documents</h2>
<p>If the form does not say what order to use, this one is easy for a reviewer to follow:</p>
<ol>
<li>Cover letter</li>
<li>CV or résumé</li>
<li>ID documents</li>
<li>Diploma and transcript</li>
<li>Certificates, references and other supporting documents</li>
</ol>

<h2>Is the result too big?</h2>
<p>Merging adds the file sizes together. If the result is over the limit, use ${a('en', 'compress-pdf', 'Compress PDF')} and choose a target such as 1MB or 2MB. Merge first and compress afterwards, so every page gets a fair share of the quality.</p>

<h2>Need the opposite?</h2>
<p>If you have one large PDF and only need a few pages, use ${a('en', 'split-pdf', 'Split PDF')} to take out just those pages.</p>

<h2>Tips</h2>
<ul>
<li>Password-protected PDFs need to be unlocked before they can be merged.</li>
<li>If a page is sideways or upside down, fix it first with ${a('en', 'rotate-pdf', 'Rotate PDF')}.</li>
<li>Everything happens on your device, so it is safe for personal documents.</li>
</ul>`,
      },
    },
  },

  // ------------------------------------------------------------------ HEIC
  {
    slug: 'convert-iphone-heic-photos-to-jpg',
    published: '2026-12-05',
    updated: '2026-12-05',
    tool: 'heic-to-jpg',
    related: ['heic-to-pdf'],
    text: {
      id: {
        title: 'Foto iPhone Ditolak? Cara Ubah HEIC ke JPG Gratis | pdf1mb',
        description:
          'Kenapa foto iPhone (HEIC) ditolak situs pendaftaran, cara mengubahnya ke JPG sekaligus mengecilkan ke 200KB, dan cara agar iPhone langsung menyimpan JPG.',
        h1: 'Foto iPhone ditolak? Ubah *HEIC ke JPG*',
        cta: 'Buka HEIC ke JPG',
        html: `
<p>Kamu memotret KTP atau pas foto dengan iPhone, lalu situs pendaftaran menolak dengan pesan “format file tidak didukung”. Penyebabnya hampir selalu sama: foto iPhone disimpan dalam format <strong>HEIC</strong>, bukan JPG.</p>

<h2>Apa itu HEIC?</h2>
<p>HEIC (atau HEIF) adalah format foto yang dipakai iPhone sejak iOS 11. Ukurannya kira-kira setengah JPG dengan kualitas yang sama, jadi memori HP lebih hemat. Sayangnya, banyak situs pendaftaran, aplikasi Windows dan HP Android lama hanya menerima JPG atau PNG.</p>
<p>Ciri-cirinya: nama file berakhiran <code>.heic</code> atau <code>.heif</code>, foto tidak bisa dibuka di laptop Windows, atau situs menolak foto padahal ukurannya kecil.</p>

<h2>Cara mengubah HEIC ke JPG</h2>
<ol>
<li>Buka ${a('id', 'heic-to-jpg', 'HEIC ke JPG')}.</li>
<li>Pilih satu atau beberapa foto HEIC.</li>
<li>Pilih ukuran. “Kualitas terbaik” untuk menyimpan foto, atau <strong>200 KB</strong> untuk pas foto dan KTP di formulir pendaftaran.</li>
<li>Ketuk “Ubah ke JPG”, lalu unduh tiap foto atau semuanya dalam ZIP.</li>
</ol>
<p>Saat pertama kali dipakai, browser selain Safari perlu beberapa detik untuk menyiapkan pengubah HEIC. Setelah itu tersimpan di browser dan tetap bisa dipakai offline.</p>

<h2>Supaya iPhone langsung menyimpan JPG</h2>
<p>Kalau sering mengunggah foto ke formulir, kamu bisa mengatur iPhone agar memotret dalam JPG:</p>
<ol>
<li>Buka <strong>Pengaturan</strong>.</li>
<li>Pilih <strong>Kamera</strong>, lalu <strong>Format</strong>.</li>
<li>Pilih <strong>Paling Kompatibel</strong>.</li>
</ol>
<p>Foto baru akan tersimpan sebagai JPG. Foto lama tetap HEIC, jadi ubah lewat pdf1mb. Ingat, JPG memakan memori sekitar dua kali lebih besar.</p>

<h2>Butuh satu PDF, bukan JPG?</h2>
<p>Untuk dokumen beberapa lembar yang difoto satu per satu, pakai ${a('id', 'heic-to-pdf', 'HEIC ke PDF')}. Semua foto langsung disusun menjadi satu PDF tanpa perlu diubah ke JPG dulu.</p>

<h2>Kenapa tidak kirim lewat WhatsApp saja?</h2>
<p>Mengirim foto ke diri sendiri lewat WhatsApp memang mengubahnya ke JPG, tapi WhatsApp juga menurunkan kualitas dan resolusinya tanpa bisa diatur, dan fotonya melewati server. Dengan pdf1mb kamu menentukan sendiri ukurannya, dan foto tidak pernah meninggalkan HP.</p>`,
      },
      en: {
        title: 'iPhone Photo Rejected? How to Convert HEIC to JPG for Free | pdf1mb',
        description:
          'Why websites reject iPhone photos (HEIC), how to convert them to JPG and shrink them to 200KB, and how to make your iPhone save JPG by default.',
        h1: 'iPhone photo rejected? Convert *HEIC to JPG*',
        cta: 'Open HEIC to JPG',
        html: `
<p>You take a photo of your ID or a passport-style picture with an iPhone, and the upload form says “file type not supported”. The reason is almost always the same: iPhones save photos as <strong>HEIC</strong>, not JPG.</p>

<h2>What is HEIC?</h2>
<p>HEIC (or HEIF) is the photo format iPhones have used since iOS 11. It is about half the size of a JPG at the same quality, so it saves storage. Unfortunately many upload forms, Windows apps and older Android phones only accept JPG or PNG.</p>
<p>Signs you have a HEIC photo: the file name ends in <code>.heic</code> or <code>.heif</code>, it will not open on a Windows laptop, or a website rejects it even though it is small.</p>

<h2>How to convert HEIC to JPG</h2>
<ol>
<li>Open ${a('en', 'heic-to-jpg', 'HEIC to JPG')}.</li>
<li>Choose one or more HEIC photos.</li>
<li>Pick a size: “Best quality” to keep the photo, or <strong>200 KB</strong> for ID and profile photos on application forms.</li>
<li>Tap “Convert to JPG” and download each photo, or all of them as a ZIP.</li>
</ol>
<p>The first time, browsers other than Safari need a few seconds to load the HEIC converter. After that it is saved in your browser and works offline too.</p>

<h2>Make your iPhone save JPG</h2>
<p>If you upload photos to forms often, you can tell the iPhone to shoot in JPG:</p>
<ol>
<li>Open <strong>Settings</strong>.</li>
<li>Tap <strong>Camera</strong>, then <strong>Formats</strong>.</li>
<li>Choose <strong>Most Compatible</strong>.</li>
</ol>
<p>New photos are then saved as JPG. Older photos stay HEIC, so convert them here. Keep in mind that JPG photos take roughly twice the storage.</p>

<h2>Need one PDF instead?</h2>
<p>For a multi-page document photographed page by page, use ${a('en', 'heic-to-pdf', 'HEIC to PDF')}. All the photos go straight into a single PDF, with no JPG step.</p>

<h2>Why not just send it through a messaging app?</h2>
<p>Sending a photo to yourself in a chat app does turn it into a JPG, but the app also lowers the quality and resolution without asking, and the photo passes through its servers. With pdf1mb you choose the size, and the photo never leaves your phone.</p>`,
      },
    },
  },

  // ------------------------------------------------------------------ Scan with phone
  {
    slug: 'scan-documents-to-pdf-with-phone',
    published: '2026-12-05',
    updated: '2026-12-05',
    tool: 'jpg-to-pdf',
    related: ['rotate-pdf', 'compress-pdf'],
    text: {
      id: {
        title: 'Cara Scan Dokumen Pakai HP Jadi PDF yang Rapi dan Kecil | pdf1mb',
        description:
          'Tips memotret dokumen dengan HP agar terbaca jelas, mengubah foto jadi PDF, memutar halaman yang miring, dan mengecilkan ukurannya untuk diunggah.',
        h1: 'Scan dokumen pakai HP jadi *PDF yang rapi*',
        cta: 'Buka JPG ke PDF',
        html: `
<p>Tidak punya scanner? HP sudah cukup. Dengan sedikit trik saat memotret, hasil scan HP bisa sejelas scanner kantor, dan ukurannya tetap kecil untuk diunggah ke formulir online.</p>

<h2>1. Ambil foto yang bagus</h2>
<ul>
<li><strong>Cahaya terang dan merata.</strong> Dekat jendela di siang hari paling bagus. Matikan flash karena bisa menimbulkan pantulan putih di kertas mengilap seperti ijazah atau KTP.</li>
<li><strong>Alas gelap dan rata.</strong> Kertas putih di atas meja gelap membuat tepi dokumen terlihat jelas.</li>
<li><strong>Potret dari atas, lurus.</strong> Pegang HP sejajar dengan kertas supaya tulisan tidak miring atau mengecil di satu sisi.</li>
<li><strong>Isi layar dengan dokumen.</strong> Makin sedikit meja yang ikut terfoto, makin tajam tulisannya.</li>
<li><strong>Jangan tertutup bayangan.</strong> Bayangan tangan atau HP sering jatuh di atas kertas. Geser posisi sampai bayangan hilang.</li>
</ul>

<h2>2. Pakai pemindai bawaan kalau ada</h2>
<p>Banyak HP sudah punya fitur pindai dokumen yang otomatis meluruskan dan memotong tepi kertas. Di iPhone, coba fitur Pindai Dokumen di aplikasi Notes atau Files. Di Android, aplikasi Google Drive punya tombol Pindai. Hasilnya biasanya sudah berupa PDF. Kalau masih terlalu besar, lanjut ke langkah 5.</p>

<h2>3. Ubah foto menjadi PDF</h2>
<p>Kalau kamu memotret dengan kamera biasa, ubah fotonya menjadi PDF:</p>
<ol>
<li>Buka ${a('id', 'jpg-to-pdf', 'JPG ke PDF')}.</li>
<li>Pilih semua foto halaman dokumen dan susun urutannya.</li>
<li>Pilih ukuran halaman A4 dan margin kecil supaya rapi saat dicetak.</li>
<li>Ketuk “Buat PDF” dan unduh hasilnya.</li>
</ol>
<p>Foto dari iPhone dalam format HEIC? Pakai ${a('id', 'heic-to-pdf', 'HEIC ke PDF')} supaya langsung jadi PDF.</p>

<h2>4. Perbaiki halaman yang miring atau terbalik</h2>
<p>Kalau ada halaman yang tersimpan menyamping atau terbalik, putar dengan ${a('id', 'rotate-pdf', 'Putar PDF')}. Ketuk halaman yang salah untuk memutarnya 90 derajat, lalu simpan.</p>

<h2>5. Kecilkan ukurannya</h2>
<p>Foto HP modern bisa 3 sampai 5MB per halaman. Untuk diunggah ke formulir, kompres dengan ${a('id', 'compress-pdf', 'Kompres PDF')} ke ukuran yang diminta, misalnya 500KB atau 1MB. Karena hasil scan memang berupa gambar, mode Maksimal biasanya memberi hasil paling kecil tanpa terlihat bedanya.</p>

<h2>Periksa sebelum mengirim</h2>
<p>Buka PDF akhir dan perbesar bagian yang penting: nama, nomor dokumen, tanggal dan tanda tangan. Kalau ada yang buram, potret ulang halaman itu dengan cahaya yang lebih terang atau pilih target ukuran yang lebih besar.</p>`,
      },
      en: {
        title: 'How to Scan Documents to PDF with Your Phone (Clear and Small) | pdf1mb',
        description:
          'Tips for photographing documents with a phone so they are easy to read, turning the photos into a PDF, fixing sideways pages, and shrinking the file for upload.',
        h1: 'Scan documents to *a clean PDF* with your phone',
        cta: 'Open JPG to PDF',
        html: `
<p>No scanner? Your phone is enough. With a few tricks while taking the photo, a phone scan can look as clear as an office scanner, and still be small enough for online forms.</p>

<h2>1. Take a good photo</h2>
<ul>
<li><strong>Bright, even light.</strong> Near a window in daylight is best. Turn off the flash, because it leaves a white glare on glossy paper such as certificates and ID cards.</li>
<li><strong>A dark, flat surface.</strong> White paper on a dark table gives clear edges.</li>
<li><strong>Shoot straight from above.</strong> Hold the phone parallel to the paper so the text is not slanted or smaller on one side.</li>
<li><strong>Fill the screen with the document.</strong> The less table in the photo, the sharper the text.</li>
<li><strong>Watch for shadows.</strong> Your hand or phone often casts a shadow on the page. Move until it is gone.</li>
</ul>

<h2>2. Use the built-in scanner if you have one</h2>
<p>Many phones can scan documents and automatically straighten and crop the page. On iPhone, try the document scanner in the Notes or Files app. On Android, the Google Drive app has a Scan button. These usually give you a PDF straight away. If it is still too big, skip to step 5.</p>

<h2>3. Turn the photos into a PDF</h2>
<p>If you used the normal camera, convert the photos into a PDF:</p>
<ol>
<li>Open ${a('en', 'jpg-to-pdf', 'JPG to PDF')}.</li>
<li>Choose the photos of every page and put them in order.</li>
<li>Pick A4 page size and a small margin so it prints neatly.</li>
<li>Tap “Create PDF” and download it.</li>
</ol>
<p>iPhone photos in HEIC format? Use ${a('en', 'heic-to-pdf', 'HEIC to PDF')} to go straight to a PDF.</p>

<h2>4. Fix sideways or upside-down pages</h2>
<p>If a page was saved sideways or upside down, fix it with ${a('en', 'rotate-pdf', 'Rotate PDF')}. Tap the wrong page to turn it 90 degrees, then save.</p>

<h2>5. Make the file smaller</h2>
<p>A modern phone photo can be 3 to 5MB per page. For online forms, use ${a('en', 'compress-pdf', 'Compress PDF')} and pick the size you need, such as 500KB or 1MB. Because scans are already images, Maximum mode usually gives the smallest file with no visible difference.</p>

<h2>Check before you send</h2>
<p>Open the final PDF and zoom in on the important parts: names, document numbers, dates and signatures. If anything is blurry, retake that page in better light or choose a larger target size.</p>`,
      },
    },
  },
  // ------------------------------------------------------------------ School / university admission
  {
    slug: 'compress-pdf-for-school-admission',
    published: '2026-12-05',
    updated: '2026-12-05',
    tool: 'compress-pdf',
    related: ['jpg-to-pdf', 'merge-pdf'],
    text: {
      id: {
        title: 'Cara Kompres PDF untuk Daftar Sekolah (SPMB/PPDB) dan SNBP | pdf1mb',
        description:
          'Siapkan KK, akta kelahiran, rapor dan ijazah dalam PDF yang pas ukurannya untuk SPMB (dulu PPDB) dan portofolio SNBP. Gratis, langsung dari HP, tanpa upload.',
        h1: 'Kompres PDF untuk *SPMB, PPDB dan SNBP*',
        cta: 'Buka Kompres PDF',
        html: `
<p>Musim daftar sekolah dan kuliah selalu sama ceritanya: berkas sudah lengkap, tapi portal menolak karena file terlalu besar. Panduan ini untuk orang tua yang mendaftarkan anak lewat SPMB (Sistem Penerimaan Murid Baru, pengganti PPDB sejak 2025) dan untuk siswa kelas 12 yang menyiapkan berkas SNBP.</p>

<h2>Berkas yang biasanya diminta</h2>
<p>Untuk SPMB, dokumen yang umum diminta antara lain:</p>
<ul>
<li>Kartu Keluarga (KK)</li>
<li>Akta kelahiran atau surat keterangan lahir</li>
<li>KTP orang tua atau wali</li>
<li>Ijazah atau surat keterangan lulus dari jenjang sebelumnya</li>
<li>Rapor dan sertifikat prestasi, kalau mendaftar jalur prestasi</li>
</ul>
<p>Batas ukuran dan format file berbeda di setiap provinsi dan kabupaten/kota. Selalu cek petunjuk di laman SPMB daerahmu, biasanya tertulis di samping kolom unggah.</p>
<p>Untuk SNBP, data rapor diisi sekolah lewat PDSS, jadi kebanyakan siswa tidak perlu mengunggah rapor sendiri. Yang perlu diunggah biasanya portofolio, khusus untuk pendaftar program studi seni dan olahraga. Ikuti format dan batas ukuran di panduan portofolio resmi SNPMB.</p>

<h2>Langkah mengompres</h2>
<ol>
<li>Kalau dokumennya masih berupa foto, ubah dulu jadi PDF dengan ${a('id', 'jpg-to-pdf', 'JPG ke PDF')}. Pilih ukuran halaman A4.</li>
<li>Buka ${a('id', 'compress-pdf', 'Kompres PDF')} dan pilih file-nya. Bisa beberapa file sekaligus, misalnya KK, akta dan ijazah.</li>
<li>Geser “Ukuran file maksimal” ke batas yang diminta portal, atau sedikit di bawahnya.</li>
<li>Ketuk “Kompres PDF”, lalu unduh satu per satu atau semuanya dalam ZIP.</li>
<li>Buka hasilnya dan pastikan NIK, nama dan tanggal lahir masih terbaca jelas. Petugas verifikasi akan menolak berkas yang buram.</li>
</ol>

<h2>Kalau portal hanya punya satu kolom unggah</h2>
<p>Ada portal yang meminta semua berkas dalam satu file. Gabungkan dulu dengan ${a('id', 'merge-pdf', 'Gabungkan PDF')}, susun sesuai urutan di petunjuk, lalu kompres hasil gabungannya.</p>

<h2>Tips agar lolos verifikasi</h2>
<ul>
<li><strong>Pakai dokumen terbaru.</strong> Data di KK harus sama dengan data yang diisi di formulir, termasuk alamat domisili.</li>
<li><strong>Satu dokumen, satu file,</strong> kecuali portal meminta digabung. Beri nama yang jelas, misalnya <code>kk_andi.pdf</code> atau <code>akta_andi.pdf</code>.</li>
<li><strong>Scan atau foto dengan terang.</strong> Lihat panduan ${a('id', 'guides/scan-documents-to-pdf-with-phone', 'scan dokumen pakai HP')} untuk tips memotret dokumen.</li>
<li><strong>Jangan menunggu hari terakhir.</strong> Portal biasanya paling lambat menjelang penutupan, dan menyiapkan file dari awal membuatmu tidak panik.</li>
</ul>

<h2>Aman untuk data anak</h2>
<p>KK dan akta kelahiran berisi data pribadi seluruh keluarga. pdf1mb memproses semuanya di dalam browser, jadi dokumen tidak pernah diunggah ke server kami.</p>`,
      },
      en: {
        title: 'How to Compress Documents for School and University Applications | pdf1mb',
        description:
          'Get birth certificates, report cards, transcripts and portfolios under the upload limit for school and university applications. Free, on your phone, no upload.',
        h1: 'Compress documents for *school and university applications*',
        cta: 'Open Compress PDF',
        html: `
<p>School enrollment and university application portals almost always limit file size. Parents registering a child for a new school, and students applying to universities or scholarships, often find that a phone scan of a report card or birth certificate is several megabytes too big. Here is how to make every document fit.</p>

<h2>Documents you are often asked for</h2>
<ul>
<li>Birth certificate</li>
<li>Proof of address, such as a utility bill or residence document</li>
<li>Parent or guardian ID</li>
<li>Report cards, transcripts or a previous diploma</li>
<li>Certificates, awards or a portfolio for arts, design, music or sports programs</li>
</ul>
<p>Every school, district and university sets its own limits. Always check the instructions next to each upload box.</p>

<h2>How to compress</h2>
<ol>
<li>If a document is still a photo, turn it into a PDF first with ${a('en', 'jpg-to-pdf', 'JPG to PDF')}. Choose A4 or Letter page size.</li>
<li>Open ${a('en', 'compress-pdf', 'Compress PDF')} and choose your files. You can pick several at once.</li>
<li>Move the “Maximum file size” slider to the portal’s limit, or just under it.</li>
<li>Tap “Compress PDF”, then download each file or all of them as a ZIP.</li>
<li>Open the results and check that names, dates and ID numbers are still sharp. Reviewers reject documents they cannot read.</li>
</ol>

<h2>Only one upload box?</h2>
<p>Some portals want everything in a single file. Combine your documents with ${a('en', 'merge-pdf', 'Merge PDF')} in the order the instructions list, then compress the merged file.</p>

<h2>Portfolios</h2>
<p>Art and design portfolios are full of high-resolution images and can be 50MB or more. Before compressing, remove pages you do not need, then try a size like 5MB or 10MB first and check that your work still looks good. Only go smaller if the portal requires it.</p>

<h2>Tips</h2>
<ul>
<li><strong>One document per file,</strong> unless the portal asks for one combined file. Use clear names, like <code>birth_certificate_alex.pdf</code>.</li>
<li><strong>Scan in good light.</strong> See our guide on ${a('en', 'guides/scan-documents-to-pdf-with-phone', 'scanning documents with your phone')}.</li>
<li><strong>Do not wait for the deadline.</strong> Portals tend to be slowest on the last day.</li>
</ul>

<h2>Safe for your family’s data</h2>
<p>Birth certificates and ID documents contain personal data about your whole family. pdf1mb processes everything inside your browser, so your documents are never uploaded to our servers.</p>`,
      },
    },
  },

  // ------------------------------------------------------------------ Reduce photo size
  {
    slug: 'reduce-photo-size-for-upload',
    published: '2026-12-05',
    updated: '2026-12-22',
    tool: 'compress-image',
    related: ['heic-to-jpg', 'jpg-to-pdf', 'compress-pdf'],
    text: {
      id: {
        title: 'Cara Mengecilkan Ukuran Foto KTP dan Ijazah untuk Upload (200KB) | pdf1mb',
        description:
          'Kecilkan foto KTP, ijazah dan pas foto ke 500KB, 200KB atau 100KB supaya diterima formulir online. Gratis, langsung dari HP, foto tidak diunggah.',
        h1: 'Mengecilkan ukuran *foto KTP dan ijazah*',
        cta: 'Buka alat kompres gambar',
        html: `
<p>Foto dari kamera HP sekarang biasanya 2 sampai 6MB, padahal banyak formulir online hanya menerima foto KTP, ijazah atau pas foto maksimal 200KB atau 500KB. Kabar baiknya, foto dokumen bisa dikecilkan sampai 10 kali lipat tanpa tulisannya jadi tidak terbaca.</p>

<h2>Cara mengecilkan foto ke 200KB</h2>
<ol>
<li>Buka ${a('id', 'compress-image', 'Kompres gambar')}. Alat ini menerima foto <strong>JPG, PNG, WebP</strong> dan HEIC dari iPhone.</li>
<li>Pilih foto KTP, ijazah atau pas foto. Bisa beberapa sekaligus.</li>
<li>Di “Ukuran maksimal per gambar”, pilih batas yang diminta: <strong>1 MB, 500 KB, 200 KB atau 100 KB</strong>, atau geser slider untuk ukuran lain.</li>
<li>Kalau formulir meminta ukuran tertentu, misalnya pas foto <strong>3 × 4 cm</strong>, isi di “Ubah ukuran”.</li>
<li>Ketuk “Kompres gambar”, lalu unduh tiap foto atau semuanya dalam ZIP.</li>
</ol>
<p>pdf1mb menurunkan kualitas foto sedikit demi sedikit, dan baru mengecilkan resolusi kalau memang perlu, sampai fotonya pas dengan batas. Secara bawaan hasilnya JPG, format yang diterima hampir semua formulir.</p>

<h2>Supaya tetap terbaca setelah dikecilkan</h2>
<ul>
<li><strong>Potong bagian yang tidak perlu dulu.</strong> Pakai fitur edit/potong di galeri HP agar yang tersisa hanya kartunya atau kertasnya. Foto yang sudah dipotong bisa dikecilkan jauh lebih banyak tanpa tulisannya kabur.</li>
<li><strong>Foto dengan cahaya terang,</strong> tanpa flash, supaya tidak ada pantulan di permukaan KTP yang mengilap.</li>
<li><strong>Cek hasilnya.</strong> Perbesar foto dan pastikan NIK, nama dan tanggal masih jelas. Kalau buram, pilih batas yang lebih besar.</li>
</ul>

<h2>Formulir minta PDF, bukan foto?</h2>
<p>Ubah fotonya jadi PDF dengan ${a('id', 'jpg-to-pdf', 'JPG ke PDF')}, lalu kalau masih terlalu besar, kecilkan dengan ${a('id', 'compress-pdf', 'Kompres PDF')} ke ukuran yang diminta.</p>

<h2>Berapa ukuran yang wajar?</h2>
<ul>
<li><strong>KTP dan pas foto:</strong> 100 sampai 200KB biasanya sudah sangat cukup.</li>
<li><strong>Ijazah atau sertifikat satu halaman:</strong> 200 sampai 500KB supaya tulisan kecil dan stempel tetap jelas.</li>
<li><strong>Swafoto dengan KTP:</strong> 200 sampai 500KB.</li>
</ul>

<h2>Kenapa tidak pakai aplikasi kompres foto?</h2>
<p>Banyak aplikasi dan situs kompres foto meminta akses ke galeri atau mengunggah foto ke server mereka. Untuk foto KTP, itu risiko penyalahgunaan data. pdf1mb bekerja di dalam browser, jadi foto tidak pernah keluar dari HP kamu.</p>`,
      },
      en: {
        title: 'How to Reduce a Photo’s File Size for Online Forms (200KB) | pdf1mb',
        description:
          'Shrink photos of your ID, passport, certificates or a passport-style picture to 500KB, 200KB or 100KB so online forms accept them. Free, on your phone, no upload.',
        h1: 'Reduce *photo file size* for online forms',
        cta: 'Open Compress image',
        html: `
<p>A photo from a modern phone camera is usually 2 to 6MB, but many online forms only accept an ID photo, a document photo or a passport-style picture under 200KB or 500KB. The good news: a photo of a document can be made ten times smaller and still be perfectly readable.</p>

<h2>How to shrink a photo to 200KB</h2>
<ol>
<li>Open ${a('en', 'compress-image', 'Compress image')}. It accepts <strong>JPG, PNG, WebP</strong> and iPhone HEIC photos.</li>
<li>Choose your photos. You can pick several at once.</li>
<li>Under “Maximum size per image”, pick the limit you need: <strong>1 MB, 500 KB, 200 KB or 100 KB</strong>, or move the slider for any other size.</li>
<li>If the form asks for an exact size, such as a <strong>3 × 4 cm</strong> photo, set it under “Resize”.</li>
<li>Tap “Compress image”, then download each photo or all of them as a ZIP.</li>
</ol>
<p>pdf1mb lowers the quality step by step, and only reduces the resolution if needed, until the photo fits. By default the result is a JPG, which almost every form accepts.</p>

<h2>Keep it readable</h2>
<ul>
<li><strong>Crop first.</strong> Use your phone’s photo editor so only the card or the page is left. A cropped photo can be made much smaller without the text getting blurry.</li>
<li><strong>Shoot in good light</strong> and without flash, to avoid glare on glossy ID cards.</li>
<li><strong>Check the result.</strong> Zoom in and make sure numbers, names and dates are clear. If not, choose a larger size.</li>
</ul>

<h2>The form wants a PDF?</h2>
<p>Turn the photo into a PDF with ${a('en', 'jpg-to-pdf', 'JPG to PDF')}. If it is still too large, shrink it with ${a('en', 'compress-pdf', 'Compress PDF')}.</p>

<h2>What size is reasonable?</h2>
<ul>
<li><strong>ID card or passport-style photo:</strong> 100 to 200KB is usually plenty.</li>
<li><strong>One-page certificate:</strong> 200 to 500KB, so small print and stamps stay sharp.</li>
<li><strong>Selfie holding your ID:</strong> 200 to 500KB.</li>
</ul>

<h2>Why not a photo compressor app?</h2>
<p>Many apps and websites ask for access to your whole gallery or upload your photos to their servers. For ID photos that is a real privacy risk. pdf1mb works inside your browser, so your photos never leave your phone.</p>`,
      },
    },
  },

  // ------------------------------------------------------------------ Pas foto 3x4 under 200KB
  {
    slug: 'passport-photo-3x4-under-200kb',
    published: '2026-12-22',
    updated: '2026-12-22',
    tool: 'compress-image',
    related: ['heic-to-jpg', 'jpg-to-pdf'],
    text: {
      id: {
        title: 'Cara Membuat Pas Foto 3x4 di Bawah 200KB dari HP | pdf1mb',
        description:
          'Ubah foto jadi pas foto 3x4 atau 4x6 cm dengan ukuran file di bawah 200KB atau 100KB untuk daftar CPNS, sekolah dan lamaran kerja. Gratis, langsung dari HP, foto tidak diunggah.',
        h1: 'Membuat *pas foto 3x4 di bawah 200KB*',
        cta: 'Buka Kompres gambar',
        html: `
<p>Banyak formulir online meminta pas foto dengan dua syarat sekaligus: ukuran cetak tertentu, misalnya <strong>3 × 4 cm</strong> atau <strong>4 × 6 cm</strong>, dan ukuran file maksimal, misalnya <strong>200 KB</strong> atau 100 KB. Keduanya bisa dibereskan sekali jalan langsung dari HP.</p>

<h2>Cara membuat pas foto 3x4 di bawah 200KB</h2>
<ol>
<li>Buka ${a('id', 'compress-image', 'Kompres gambar')}.</li>
<li>Pilih foto kamu. Foto JPG, PNG dan HEIC dari iPhone bisa dipakai.</li>
<li>Di “Ukuran maksimal per gambar”, pilih <strong>200 KB</strong>, atau batas lain yang diminta formulir.</li>
<li>Di “Ubah ukuran”, pilih <strong>Sentimeter (cm)</strong>, lalu ketuk tombol <strong>3 × 4 cm</strong>. Untuk ukuran lain, ketuk 2 × 3 atau 4 × 6 cm, atau isi lebar dan tinggi sendiri.</li>
<li>Biarkan “Potong bagian tengah supaya pas persis” tetap tercentang, supaya wajah tidak gepeng.</li>
<li>Ketuk “Kompres gambar”, lalu unduh hasilnya.</li>
</ol>
<p>Hasilnya JPG berukuran 354 × 472 piksel (3 × 4 cm pada 300 DPI), biasanya jauh di bawah 200 KB.</p>

<h2>Formulir minta ukuran dalam piksel?</h2>
<p>Pilih <strong>Piksel (px)</strong> lalu isi lebar dan tinggi yang diminta, misalnya 400 × 600. Kalau hanya diminta lebarnya, isi lebar saja supaya proporsi foto tetap.</p>

<h2>Supaya hasilnya rapi</h2>
<ul>
<li><strong>Posisikan wajah di tengah foto.</strong> Bagian yang dipotong ada di tepi, jadi wajah yang sudah di tengah tidak ikut terpotong.</li>
<li><strong>Pakai foto yang terang dan tajam.</strong> Foto buram tidak jadi lebih jelas setelah dikecilkan.</li>
<li><strong>Ikuti ketentuan di pengumuman resmi,</strong> misalnya warna latar dan pakaian. pdf1mb hanya mengubah ukuran dan berat file, tidak mengganti latar foto.</li>
<li><strong>Cek hasilnya</strong> sebelum diunggah: buka dan perbesar, pastikan wajah tetap jelas.</li>
</ul>

<h2>Berapa DPI yang dipilih?</h2>
<p><strong>300 DPI</strong> adalah pilihan umum untuk foto yang mungkin dicetak. Kalau batas ukurannya sangat kecil, misalnya 50 KB, coba <strong>150 DPI</strong> supaya kualitasnya tidak perlu diturunkan terlalu banyak.</p>

<h2>Aman untuk foto pribadi</h2>
<p>Semua proses berjalan di browser HP atau laptopmu. Pas foto kamu tidak diunggah ke server mana pun.</p>`,
      },
      en: {
        title: 'How to Make a 3x4 cm Passport-Style Photo Under 200KB | pdf1mb',
        description:
          'Turn any photo into a 3x4 or 4x6 cm passport-style photo with a file size under 200KB or 100KB for online applications. Free, on your phone, nothing is uploaded.',
        h1: 'Make a *3x4 cm photo under 200KB*',
        cta: 'Open Compress image',
        html: `
<p>Many online forms ask for a passport-style photo with two rules at once: a print size such as <strong>3 × 4 cm</strong> or <strong>4 × 6 cm</strong>, and a maximum file size such as <strong>200 KB</strong> or 100 KB. You can meet both in one go, right on your phone.</p>

<h2>How to make a 3x4 cm photo under 200KB</h2>
<ol>
<li>Open ${a('en', 'compress-image', 'Compress image')}.</li>
<li>Choose your photo. JPG, PNG and iPhone HEIC photos all work.</li>
<li>Under “Maximum size per image”, pick <strong>200 KB</strong>, or whatever limit the form asks for.</li>
<li>Under “Resize”, choose <strong>Centimetres (cm)</strong> and tap <strong>3 × 4 cm</strong>. For other sizes tap 2 × 3 or 4 × 6 cm, or type your own width and height.</li>
<li>Keep “Crop the centre to fit the size exactly” ticked so the face is not stretched.</li>
<li>Tap “Compress image” and download the result.</li>
</ol>
<p>You get a JPG of 354 × 472 pixels (3 × 4 cm at 300 DPI), usually well under 200 KB.</p>

<h2>The form asks for pixels?</h2>
<p>Choose <strong>Pixels (px)</strong> and type the width and height it asks for, for example 400 × 600. If only the width is given, fill in the width alone to keep the proportions.</p>

<h2>Tips for a clean result</h2>
<ul>
<li><strong>Keep your face in the middle of the photo.</strong> Cropping takes away the edges, so a centred face stays in.</li>
<li><strong>Use a bright, sharp photo.</strong> A blurry photo does not get clearer when it is made smaller.</li>
<li><strong>Follow the official requirements,</strong> such as background colour and clothing. pdf1mb only changes the size and file weight; it does not change the background.</li>
<li><strong>Check the result</strong> before uploading: open it and zoom in to make sure the face is clear.</li>
</ul>

<h2>Which DPI should I pick?</h2>
<p><strong>300 DPI</strong> is the usual choice for photos that may be printed. If the size limit is very small, such as 50 KB, try <strong>150 DPI</strong> so the quality does not have to drop as much.</p>

<h2>Safe for personal photos</h2>
<p>Everything runs in the browser on your phone or computer. Your photo is never uploaded to any server.</p>`,
      },
    },
  },
  // ------------------------------------------------------------------ PDF to JPG for chat apps
  {
    slug: 'pdf-to-jpg-for-whatsapp',
    published: '2026-12-05',
    updated: '2026-12-05',
    tool: 'pdf-to-jpg',
    related: ['split-pdf'],
    text: {
      id: {
        title: 'Cara Ubah PDF ke JPG untuk Dikirim Lewat WhatsApp | pdf1mb',
        description:
          'Ubah halaman PDF jadi gambar JPG supaya langsung terlihat di chat WhatsApp, bisa dipasang di status, dan mudah dibuka di HP siapa saja. Gratis, tanpa aplikasi.',
        h1: 'Ubah PDF ke JPG untuk *kirim lewat WhatsApp*',
        cta: 'Buka PDF ke JPG',
        html: `
<p>Mengirim PDF lewat WhatsApp itu praktis, tapi penerima harus mengunduh dan membukanya dulu. Untuk jadwal, brosur, undangan, bukti transfer atau pengumuman sekolah, gambar JPG lebih enak: langsung terlihat di chat, bisa dipasang di status, dan bisa dibuka di HP apa pun.</p>

<h2>Cara mengubah PDF ke JPG</h2>
<ol>
<li>Buka ${a('id', 'pdf-to-jpg', 'PDF ke JPG')}.</li>
<li>Pilih file PDF-nya.</li>
<li>Pilih kualitas gambar. Untuk WhatsApp, <strong>Standar (150 DPI)</strong> biasanya paling pas: tajam di layar HP dan ukurannya tidak besar.</li>
<li>Ketuk “Ubah ke JPG”. Setiap halaman menjadi satu gambar. Unduh halaman yang kamu perlukan, atau semuanya dalam ZIP.</li>
<li>Kirim gambarnya lewat WhatsApp seperti mengirim foto biasa.</li>
</ol>

<h2>Pilih kualitas yang tepat</h2>
<ul>
<li><strong>Kecil (72 DPI):</strong> untuk pratinjau cepat atau status. Tulisan kecil bisa sulit dibaca.</li>
<li><strong>Standar (150 DPI):</strong> pilihan terbaik untuk dikirim lewat chat.</li>
<li><strong>Tinggi (300 DPI):</strong> untuk dicetak atau kalau ada tulisan sangat kecil, misalnya tabel. File-nya lebih besar.</li>
</ul>

<h2>Supaya gambar tidak buram di WhatsApp</h2>
<p>WhatsApp mengompres ulang foto yang dikirim, sehingga tulisan kecil bisa jadi kabur. Ada dua cara mengatasinya:</p>
<ul>
<li>Saat mengirim, aktifkan pilihan kualitas <strong>HD</strong> kalau tersedia di aplikasimu.</li>
<li>Atau kirim gambar <strong>sebagai dokumen</strong>, supaya file terkirim apa adanya tanpa dikompres.</li>
</ul>

<h2>Hanya perlu beberapa halaman?</h2>
<p>Kalau PDF-nya tebal dan kamu hanya butuh satu atau dua halaman, kamu bisa langsung mengunduh halaman itu saja dari hasil PDF ke JPG. Kalau ingin tetap dalam bentuk PDF, ambil halamannya dengan ${a('id', 'split-pdf', 'Pisahkan PDF')}.</p>

<h2>Kapan sebaiknya tetap kirim PDF?</h2>
<p>Untuk dokumen resmi seperti kontrak, surat ber-tanda tangan digital atau dokumen yang akan dicetak ulang, kirim PDF aslinya. Mengubah ke JPG menghilangkan tanda tangan digital, dan teks di gambar tidak bisa disalin atau dicari.</p>`,
      },
      en: {
        title: 'How to Convert PDF to JPG to Share in Chat Apps | pdf1mb',
        description:
          'Turn PDF pages into JPG images that show up right in WhatsApp, Telegram or Messenger chats and can be posted as a story. Free, no app needed.',
        h1: 'Convert PDF to JPG to *share in chat apps*',
        cta: 'Open PDF to JPG',
        html: `
<p>Sending a PDF in a chat app works, but the other person has to download and open it first. For schedules, flyers, invitations, receipts or school notices, a JPG is friendlier: it shows up right in the chat, can be posted as a story, and opens on any phone.</p>

<h2>How to convert PDF to JPG</h2>
<ol>
<li>Open ${a('en', 'pdf-to-jpg', 'PDF to JPG')}.</li>
<li>Choose your PDF file.</li>
<li>Pick the image quality. For chat apps, <strong>Standard (150 DPI)</strong> is usually best: sharp on a phone screen and not too big.</li>
<li>Tap “Convert to JPG”. Each page becomes one image. Download the pages you need, or all of them as a ZIP.</li>
<li>Send the images like any other photo.</li>
</ol>

<h2>Pick the right quality</h2>
<ul>
<li><strong>Small (72 DPI):</strong> for quick previews or stories. Small print can be hard to read.</li>
<li><strong>Standard (150 DPI):</strong> the best choice for sharing in a chat.</li>
<li><strong>High (300 DPI):</strong> for printing, or for very small text such as tables. The files are larger.</li>
</ul>

<h2>Keep images sharp in chat apps</h2>
<p>Most chat apps recompress photos you send, which can blur small text. Two ways around it:</p>
<ul>
<li>Turn on the <strong>HD</strong> or high-quality option when sending, if your app has one.</li>
<li>Or send the image <strong>as a file/document</strong>, so it arrives exactly as it is.</li>
</ul>

<h2>Only need a few pages?</h2>
<p>If the PDF is long and you need only one or two pages, just download those pages from the PDF to JPG results. If you want to keep them as a PDF, take them out with ${a('en', 'split-pdf', 'Split PDF')}.</p>

<h2>When to send the PDF instead</h2>
<p>For official documents such as contracts, digitally signed letters or anything that will be printed again, send the original PDF. Converting to JPG removes digital signatures, and text in an image cannot be copied or searched.</p>`,
      },
    },
  },
  // ------------------------------------------------------------------ Extract pages / split a PDF
  {
    slug: 'extract-pages-from-pdf',
    published: '2026-12-23',
    updated: '2026-12-23',
    tool: 'split-pdf',
    related: ['delete-pdf-pages', 'merge-pdf', 'compress-pdf'],
    text: {
      id: {
        title: 'Cara Mengambil Halaman Tertentu dari PDF dan Memisahkan PDF di HP | pdf1mb',
        description:
          'Ambil satu atau beberapa halaman dari PDF, atau pecah satu scan berisi banyak dokumen jadi file terpisah untuk diunggah. Gratis, langsung di HP, file tidak diunggah.',
        h1: 'Cara mengambil *halaman tertentu* dari PDF',
        cta: 'Buka Pisah PDF',
        html: `
<p>Sering kali kita hanya butuh sebagian dari sebuah PDF: satu halaman SK, halaman nilai dari rapor, atau lembar tanda tangan dari kontrak. Ada juga kasus sebaliknya, misalnya KTP, KK dan ijazah ter-scan jadi satu PDF, padahal formulir online meminta tiap dokumen diunggah di kolom sendiri. Dua-duanya bisa diselesaikan dengan memisahkan PDF, langsung dari HP, tanpa aplikasi tambahan.</p>

<h2>Pilih cara memisah yang pas</h2>
<p>Alat ${a('id', 'split-pdf', 'Pisah PDF')} punya tiga pilihan. Pilih sesuai hasil yang kamu mau:</p>
<div class="table-wrap"><table>
<thead><tr><th>Kebutuhan</th><th>Pilihan di alat</th><th>Hasil</th></tr></thead>
<tbody>
<tr><td>Ambil beberapa halaman jadi satu file</td><td>Ambil halaman terpilih jadi satu PDF</td><td>1 PDF berisi halaman yang kamu ketuk</td></tr>
<tr><td>Pecah satu scan jadi beberapa dokumen</td><td>Rentang halaman sendiri</td><td>1 PDF untuk tiap rentang</td></tr>
<tr><td>Jadikan semua halaman file sendiri-sendiri</td><td>Setiap halaman jadi PDF terpisah</td><td>Banyak PDF dalam satu ZIP</td></tr>
</tbody>
</table></div>

<h2>Langkah mengambil halaman tertentu</h2>
<ol>
<li>Buka ${a('id', 'split-pdf', 'Pisah PDF')} di Chrome atau Safari.</li>
<li>Pilih file PDF-nya. File dibaca di HP kamu dan tidak dikirim ke mana pun.</li>
<li>Pilih <strong>Ambil halaman terpilih jadi satu PDF</strong>, lalu ketuk halaman yang kamu perlukan.</li>
<li>Ketuk “Pisahkan PDF”, lalu unduh hasilnya.</li>
</ol>

<h2>Memecah satu scan jadi beberapa dokumen</h2>
<p>Misalnya file scan kamu berisi 6 halaman: halaman 1 KTP, halaman 2 KK, halaman 3 sampai 4 ijazah, dan halaman 5 sampai 6 transkrip. Pilih <strong>Rentang halaman sendiri</strong> dan ketik:</p>
<p><code>1, 2, 3-4, 5-6</code></p>
<p>Hasilnya empat PDF terpisah, satu untuk tiap dokumen. Pisahkan rentang dengan koma, dan pakai tanda strip untuk beberapa halaman berurutan.</p>

<h2>Kualitas tetap sama</h2>
<p>Halaman disalin persis seperti aslinya. Tulisan tidak jadi buram dan teks yang bisa disalin tetap bisa disalin. Karena itu, ukuran file hasil pisah biasanya sudah jauh lebih kecil dari file asli. Kalau masih melebihi batas unggah, kecilkan lagi dengan ${a('id', 'compress-pdf', 'Kompres PDF')}.</p>

<h2>Kalau yang perlu dibuang hanya sedikit</h2>
<p>Kalau kamu ingin menyimpan hampir semua halaman dan hanya membuang satu atau dua, misalnya halaman kosong dari scanner, lebih cepat pakai ${a('id', 'delete-pdf-pages', 'Hapus Halaman PDF')}. Sebaliknya, kalau halaman dari beberapa file perlu disatukan lagi dalam urutan baru, gunakan ${a('id', 'merge-pdf', 'Gabung PDF')} setelah memisahkannya.</p>

<h2>Perhatikan dokumen bertanda tangan digital</h2>
<p>PDF yang memiliki tanda tangan digital atau e-Meterai akan kehilangan keabsahan tanda tangannya kalau halamannya dipisah atau diubah. Untuk dokumen seperti itu, kirim file aslinya utuh, atau minta penerbitnya membuatkan dokumen terpisah.</p>`,
      },
      en: {
        title: 'How to Extract Pages from a PDF or Split It into Separate Files | pdf1mb',
        description:
          'Save just the pages you need from a PDF, or split one scan that holds several documents into separate files for upload. Free, works on your phone, no upload.',
        h1: 'How to *extract pages* from a PDF',
        cta: 'Open Split PDF',
        html: `
<p>Often you only need part of a PDF: one page of a certificate, the grades page of a school report, or the signature page of a contract. Sometimes it is the other way round: your ID card, proof of address and diploma were scanned into one PDF, but the online form wants each document in its own upload box. Both jobs are solved by splitting the PDF, right on your phone or computer, without installing anything.</p>

<h2>Pick the right way to split</h2>
<p>${a('en', 'split-pdf', 'Split PDF')} offers three options. Choose the one that matches the result you want:</p>
<div class="table-wrap"><table>
<thead><tr><th>You want to</th><th>Option in the tool</th><th>Result</th></tr></thead>
<tbody>
<tr><td>Keep a few pages as one file</td><td>Extract selected pages into one PDF</td><td>1 PDF with the pages you tapped</td></tr>
<tr><td>Break one scan into several documents</td><td>Custom ranges</td><td>1 PDF for each range</td></tr>
<tr><td>Save every page on its own</td><td>Every page as a separate PDF</td><td>Many PDFs in one ZIP file</td></tr>
</tbody>
</table></div>

<h2>Extract specific pages, step by step</h2>
<ol>
<li>Open ${a('en', 'split-pdf', 'Split PDF')} in your browser.</li>
<li>Choose your PDF. It is read on your device and never sent anywhere.</li>
<li>Choose <strong>Extract selected pages into one PDF</strong>, then tap the pages you need.</li>
<li>Tap “Split PDF” and download the result.</li>
</ol>

<h2>Break one scan into several documents</h2>
<p>Say your scan has 6 pages: page 1 is your ID card, page 2 a proof of address, pages 3 to 4 a diploma and pages 5 to 6 a transcript. Choose <strong>Custom ranges</strong> and type:</p>
<p><code>1, 2, 3-4, 5-6</code></p>
<p>You get four separate PDFs, one per document. Separate ranges with commas and use a dash for consecutive pages.</p>

<h2>No loss in quality</h2>
<p>Pages are copied exactly as they are. Text stays sharp and stays selectable. Because each new file holds fewer pages, it is usually much smaller than the original. If it is still over the upload limit, shrink it with ${a('en', 'compress-pdf', 'Compress PDF')}.</p>

<h2>When you only need to drop a page or two</h2>
<p>If you want to keep almost everything and remove just a blank page from the scanner, ${a('en', 'delete-pdf-pages', 'Delete PDF Pages')} is quicker. And if pages from several files need to go back together in a new order, split them first and then use ${a('en', 'merge-pdf', 'Merge PDF')}.</p>

<h2>Digitally signed documents</h2>
<p>A PDF with a digital signature loses the validity of that signature once pages are split off or changed. For signed contracts and official letters, send the original file whole, or ask the issuer for a separate document.</p>`,
      },
    },
  },
  // ------------------------------------------------------------------ Delete blank pages and fix upside-down pages
  {
    slug: 'remove-blank-pages-and-fix-rotation',
    published: '2026-12-23',
    updated: '2026-12-23',
    tool: 'delete-pdf-pages',
    related: ['rotate-pdf', 'split-pdf', 'compress-pdf'],
    text: {
      id: {
        title: 'Cara Menghapus Halaman Kosong dan Membetulkan Halaman Terbalik di PDF | pdf1mb',
        description:
          'Rapikan hasil scan sebelum dikirim: buang halaman kosong atau yang tidak perlu, lalu putar halaman yang miring atau terbalik. Gratis, langsung di HP, tanpa upload.',
        h1: 'Hapus halaman kosong dan *betulkan halaman terbalik*',
        cta: 'Buka Hapus Halaman PDF',
        html: `
<p>Hasil scan jarang langsung rapi. Scanner dua sisi sering menyisipkan halaman kosong, ada lembar yang ikut ter-scan padahal tidak diminta, dan satu atau dua halaman bisa tersimpan miring atau terbalik. Dokumen seperti itu terlihat kurang rapi saat dikirim ke kantor, kampus atau HRD, dan ukurannya jadi lebih besar dari seharusnya. Panduan ini menunjukkan cara merapikannya dalam dua langkah singkat.</p>

<h2>Langkah 1: buang halaman yang tidak perlu</h2>
<ol>
<li>Buka ${a('id', 'delete-pdf-pages', 'Hapus Halaman PDF')}.</li>
<li>Pilih file PDF-nya. Semua halaman tampil sebagai gambar kecil.</li>
<li>Ketuk halaman yang ingin dibuang. Halaman yang ditandai akan terlihat berbeda. Salah ketuk? Ketuk sekali lagi untuk membatalkan.</li>
<li>Ketuk “Hapus halaman dan simpan”, lalu unduh PDF barunya.</li>
</ol>
<p>File aslimu tidak berubah, jadi kalau ada yang keliru kamu bisa mengulang dari file awal.</p>

<h2>Langkah 2: putar halaman yang miring atau terbalik</h2>
<ol>
<li>Buka ${a('id', 'rotate-pdf', 'Putar PDF')} dan pilih PDF hasil langkah 1.</li>
<li>Ketuk halaman yang posisinya salah. Setiap ketukan memutar halaman 90° searah jarum jam, jadi halaman terbalik perlu diketuk dua kali.</li>
<li>Kalau semua halaman salah arah, pakai tombol <strong>Semua ke kiri</strong> atau <strong>Semua ke kanan</strong>.</li>
<li>Ketuk “Simpan PDF”. Putarannya permanen, jadi file akan terbuka dengan posisi benar di aplikasi pembaca PDF mana pun.</li>
</ol>

<h2>Kenapa perlu dirapikan dulu?</h2>
<ul>
<li><strong>Lebih kecil:</strong> setiap halaman kosong tetap menambah ukuran file. Membuangnya membantu file masuk ke batas unggah.</li>
<li><strong>Lebih mudah dibaca:</strong> pemeriksa tidak perlu memutar layar atau melewati halaman kosong.</li>
<li><strong>Lebih aman:</strong> lembar yang tidak diminta, misalnya halaman berisi data pribadi lain, tidak ikut terkirim.</li>
</ul>

<h2>Kalau ukurannya masih kebesaran</h2>
<p>Setelah dirapikan, cek ukuran file. Kalau masih di atas batas, kecilkan dengan ${a('id', 'compress-pdf', 'Kompres PDF')}. Kalau ternyata yang kamu perlukan hanya beberapa halaman saja, lebih praktis pakai ${a('id', 'split-pdf', 'Pisah PDF')} dan ambil halaman itu langsung.</p>

<h2>Semua diproses di HP kamu</h2>
<p>Dokumen hasil scan sering berisi data pribadi. pdf1mb memproses file di dalam browser, jadi halamannya tidak pernah diunggah ke server.</p>`,
      },
      en: {
        title: 'How to Remove Blank Pages and Fix Upside-Down Pages in a PDF | pdf1mb',
        description:
          'Tidy a scan before you send it: delete blank or unwanted pages, then rotate pages that are sideways or upside down. Free, works on your phone, no upload.',
        h1: 'Remove blank pages and *fix upside-down pages*',
        cta: 'Open Delete PDF Pages',
        html: `
<p>Scans are rarely tidy straight away. Duplex scanners add blank pages, a sheet you did not need gets scanned along with the rest, and a page or two ends up sideways or upside down. A document like that looks careless when it reaches an office, a school or a recruiter, and it is bigger than it needs to be. This guide shows how to clean it up in two short steps.</p>

<h2>Step 1: remove the pages you do not need</h2>
<ol>
<li>Open ${a('en', 'delete-pdf-pages', 'Delete PDF Pages')}.</li>
<li>Choose your PDF. Every page appears as a thumbnail.</li>
<li>Tap the pages you want to remove. Marked pages look different. Tapped the wrong one? Tap it again to unmark it.</li>
<li>Tap “Delete pages and save” and download the new PDF.</li>
</ol>
<p>Your original file is never changed, so if something goes wrong you can start again from it.</p>

<h2>Step 2: rotate sideways or upside-down pages</h2>
<ol>
<li>Open ${a('en', 'rotate-pdf', 'Rotate PDF')} and choose the PDF from step 1.</li>
<li>Tap each page that is the wrong way round. Every tap turns it 90° clockwise, so an upside-down page needs two taps.</li>
<li>If every page is wrong, use <strong>All left</strong> or <strong>All right</strong>.</li>
<li>Tap “Save PDF”. The rotation is permanent, so the file opens the right way up in any PDF reader.</li>
</ol>

<h2>Why tidy it first?</h2>
<ul>
<li><strong>Smaller:</strong> every blank page still adds to the file size. Removing them helps you fit under upload limits.</li>
<li><strong>Easier to read:</strong> the person checking your document does not have to turn their screen or skip empty pages.</li>
<li><strong>Safer:</strong> sheets nobody asked for, such as a page with other personal details, are not sent along.</li>
</ul>

<h2>If the file is still too big</h2>
<p>After cleaning up, check the file size. If it is still over the limit, shrink it with ${a('en', 'compress-pdf', 'Compress PDF')}. If you only need a few pages in the end, ${a('en', 'split-pdf', 'Split PDF')} lets you take those pages directly.</p>

<h2>It all happens on your device</h2>
<p>Scanned documents often contain personal information. pdf1mb processes files inside your browser, so your pages are never uploaded to a server.</p>`,
      },
    },
  },
  // ------------------------------------------------------------------ WebP
  {
    slug: 'convert-webp-to-jpg',
    published: '2026-12-27',
    updated: '2026-12-27',
    tool: 'webp-to-jpg',
    related: ['compress-image', 'jpg-to-pdf'],
    text: {
      id: {
        title: 'Gambar WebP Tidak Bisa Dibuka atau Diunggah? Cara Ubah WebP ke JPG | pdf1mb',
        description:
          'Kenapa gambar yang disimpan dari internet berformat WebP, kenapa sering ditolak formulir, dan cara mengubahnya ke JPG gratis langsung dari HP atau laptop.',
        h1: 'Cara ubah *WebP ke JPG*',
        cta: 'Buka WebP ke JPG',
        html: `
<p>Kamu menyimpan gambar dari sebuah situs, lalu ternyata file-nya berakhiran <code>.webp</code>. Formulir pendaftaran menolaknya, aplikasi edit foto tidak bisa membukanya, atau tukang cetak minta JPG. Untungnya mengubah WebP ke JPG hanya butuh beberapa detik.</p>

<h2>Apa itu WebP?</h2>
<p>WebP adalah format gambar buatan Google yang ukurannya lebih kecil dari JPG dengan kualitas yang mirip. Karena hemat kuota, banyak situs berita, toko online dan media sosial menyajikan gambarnya dalam WebP. Masalahnya, tidak semua aplikasi dan formulir mau menerimanya.</p>

<h2>Cara mengubah WebP ke JPG</h2>
<ol>
<li>Buka ${a('id', 'webp-to-jpg', 'WebP ke JPG')}.</li>
<li>Pilih satu atau beberapa gambar WebP. Bisa dari galeri HP atau folder Download di laptop.</li>
<li>Pilih “Kualitas terbaik”, atau ukuran maksimal seperti <strong>200 KB</strong> kalau formulirnya membatasi ukuran.</li>
<li>Ketuk “Ubah ke JPG”. Hasilnya tampil di daftar file, lengkap dengan ukuran baru.</li>
<li>Ketuk “Unduh” di tiap gambar, atau “Unduh semua (ZIP)” kalau gambarnya banyak.</li>
</ol>

<h2>Bagaimana dengan latar transparan?</h2>
<p>Gambar WebP bisa punya latar transparan, misalnya logo atau stiker. JPG tidak mendukung transparansi, jadi pdf1mb mengubah bagian transparan menjadi <strong>putih</strong>, bukan hitam. Kalau latar transparannya harus tetap ada, simpan sebagai PNG lewat ${a('id', 'compress-image', 'Kompres gambar')} dengan pilihan format PNG.</p>

<h2>Perlu ukuran tertentu atau jadi PDF?</h2>
<ul>
<li>Untuk ukuran piksel atau sentimeter, misalnya pas foto 3 × 4 cm, pakai ${a('id', 'compress-image', 'Kompres gambar')}.</li>
<li>Untuk menggabungkan beberapa gambar jadi satu dokumen, pakai ${a('id', 'jpg-to-pdf', 'JPG ke PDF')}. Alat itu juga membaca WebP.</li>
</ul>

<h2>Aman untuk gambar pribadi</h2>
<p>Semua proses berjalan di browser HP atau laptopmu. Gambar tidak diunggah ke server mana pun, jadi aman juga untuk foto pribadi dan dokumen.</p>`,
      },
      en: {
        title: 'WebP Image Won’t Open or Upload? How to Convert WebP to JPG | pdf1mb',
        description:
          'Why images saved from websites are WebP, why forms and apps reject them, and how to convert WebP to JPG for free on your phone or computer.',
        h1: 'How to convert *WebP to JPG*',
        cta: 'Open WebP to JPG',
        html: `
<p>You save a picture from a website and the file ends in <code>.webp</code>. An upload form rejects it, your photo editor will not open it, or the print shop asks for a JPG. Converting WebP to JPG takes only a few seconds.</p>

<h2>What is WebP?</h2>
<p>WebP is an image format made by Google. It is smaller than JPG at a similar quality, so many news sites, online shops and social networks serve their pictures as WebP. The catch is that not every app and form accepts it.</p>

<h2>How to convert WebP to JPG</h2>
<ol>
<li>Open ${a('en', 'webp-to-jpg', 'WebP to JPG')}.</li>
<li>Choose one or more WebP images, from your phone gallery or your Downloads folder.</li>
<li>Pick “Best quality”, or a maximum size such as <strong>200 KB</strong> if the form has a size limit.</li>
<li>Tap “Convert to JPG”. The results appear in the file list with their new size.</li>
<li>Tap “Download” on each image, or “Download all (ZIP)” for many images.</li>
</ol>

<h2>What about transparent backgrounds?</h2>
<p>WebP images can have a transparent background, for example logos and stickers. JPG cannot store transparency, so pdf1mb turns transparent areas <strong>white</strong>, not black. If you need to keep the transparency, save it as PNG with ${a('en', 'compress-image', 'Compress image')} and the PNG format option.</p>

<h2>Need an exact size or a PDF?</h2>
<ul>
<li>For a size in pixels or centimetres, such as a 3 × 4 cm photo, use ${a('en', 'compress-image', 'Compress image')}.</li>
<li>To put several images into one document, use ${a('en', 'jpg-to-pdf', 'JPG to PDF')}. It reads WebP too.</li>
</ul>

<h2>Safe for private pictures</h2>
<p>Everything runs in the browser on your phone or computer. Your images are never uploaded to a server, so it is safe for personal photos and documents too.</p>`,
      },
    },
  },
];

export const guideBySlug = (slug: string) => GUIDES.find((g) => g.slug === slug)!;
/** Guides that use or mention a tool, main tool first. */
export const guidesForTool = (tool: string) =>
  [...GUIDES.filter((g) => g.tool === tool), ...GUIDES.filter((g) => g.tool !== tool && g.related.includes(tool))];

export const guidesUi = {
  en: {
    nav: 'Guides',
    title: 'PDF Guides and Tips — pdf1mb',
    description:
      'Short, practical guides: compress PDFs for online forms and applications, shrink photos, merge documents, convert iPhone photos and share PDFs as images.',
    h1: 'PDF *guides* and tips',
    intro: 'Short, practical guides for everyday document chores, from strict upload limits to iPhone photos.',
    updated: 'Updated',
    read: 'Read guide',
    related: 'Related guides',
    more: 'More guides',
    all: 'All guides',
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  },
  id: {
    nav: 'Panduan',
    title: 'Panduan dan Tips PDF — pdf1mb',
    description:
      'Panduan singkat dan praktis: kompres PDF untuk CPNS, SPMB dan lamaran kerja, kecilkan foto KTP, gabung dokumen, ubah foto iPhone, dan PDF ke JPG untuk WhatsApp.',
    h1: '*Panduan* dan tips PDF',
    intro: 'Panduan singkat untuk urusan dokumen sehari-hari, dari batas ukuran unggah sampai foto iPhone.',
    updated: 'Diperbarui',
    read: 'Baca panduan',
    related: 'Panduan terkait',
    more: 'Panduan lainnya',
    all: 'Semua panduan',
    months: ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'],
  },
} as const;

export const fmtDate = (lang: Lang, ymd: string) => {
  const [y, m, d] = ymd.split('-').map(Number);
  return `${d} ${guidesUi[lang].months[m - 1]} ${y}`;
};
