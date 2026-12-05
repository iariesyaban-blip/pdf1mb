import { SITE } from '../config';
import type { Lang } from './ui';

export interface InfoPage { title: string; description: string; h1: string; html: string }

const privacyUpdated = { en: 'Last updated: 5 December 2026', id: 'Terakhir diperbarui: 5 Desember 2026' };
const updated = { en: 'Last updated: 3 December 2026', id: 'Terakhir diperbarui: 3 Desember 2026' };
const mail = `<a href="mailto:${SITE.contactEmail}">${SITE.contactEmail}</a>`;

export const PAGES: Record<'about' | 'contact' | 'privacy' | 'terms', Record<Lang, InfoPage>> = {
  about: {
    en: {
      title: 'About pdf1mb — Free, Private PDF Tools',
      description: 'pdf1mb is a free set of PDF tools that runs entirely in your browser. Learn why we built it and how it keeps your files private.',
      h1: 'About pdf1mb',
      html: `
<p>pdf1mb started with a simple, everyday problem: a website that only accepts PDFs under 1MB, and a scanned document that is far bigger. Most online tools solve this by asking you to upload your file to their server. For ID cards, certificates, bank statements and contracts, that never felt right.</p>
<p>So we built pdf1mb to do the work <strong>inside your browser</strong>. When you choose a file, it is read and processed by your own phone or computer using open-source libraries (pdf-lib and Mozilla’s pdf.js). Nothing is uploaded, so there is nothing for anyone to store, leak or sell.</p>
<h2>What you can do</h2>
<ul>
<li>Compress PDFs to an exact target such as 1MB, 500KB or 200KB</li>
<li>Merge, split, rotate and delete pages</li>
<li>Convert PDF to JPG and JPG to PDF</li>
</ul>
<h2>How we keep it free</h2>
<p>pdf1mb is free with no sign-up, no watermark and no limits. We cover hosting costs with a few unobtrusive ads and with donations from people who find the tools useful.</p>
<h2>Made in Indonesia, for everyone</h2>
<p>pdf1mb is available in English and Bahasa Indonesia. It is designed for phones first, because that is how most people get things done today.</p>`,
    },
    id: {
      title: 'Tentang pdf1mb — Alat PDF Gratis dan Aman',
      description: 'pdf1mb adalah kumpulan alat PDF gratis yang berjalan sepenuhnya di browser. Kenali alasan kami membuatnya dan cara pdf1mb menjaga privasi file kamu.',
      h1: 'Tentang pdf1mb',
      html: `
<p>pdf1mb berawal dari masalah sehari-hari: situs pendaftaran hanya menerima PDF di bawah 1MB, padahal hasil scan dokumen jauh lebih besar. Kebanyakan alat online menyelesaikannya dengan meminta kamu mengunggah file ke server mereka. Untuk KTP, ijazah, rekening koran dan kontrak, rasanya kurang aman.</p>
<p>Karena itu pdf1mb dibuat agar semua proses berjalan <strong>di dalam browser</strong>. Saat kamu memilih file, file dibaca dan diproses oleh HP atau laptopmu sendiri menggunakan pustaka open-source (pdf-lib dan pdf.js dari Mozilla). Tidak ada yang diunggah, jadi tidak ada yang bisa disimpan, bocor atau dijual.</p>
<h2>Yang bisa kamu lakukan</h2>
<ul>
<li>Kompres PDF ke target pasti seperti 1MB, 500KB atau 200KB</li>
<li>Gabung, pisah, putar dan hapus halaman</li>
<li>Ubah PDF ke JPG dan JPG ke PDF</li>
</ul>
<h2>Bagaimana tetap gratis</h2>
<p>pdf1mb gratis tanpa daftar akun, tanpa watermark dan tanpa batas. Biaya hosting ditutup dari beberapa iklan yang tidak mengganggu dan dari donasi orang-orang yang merasa terbantu.</p>
<h2>Buatan Indonesia, untuk semua</h2>
<p>pdf1mb tersedia dalam Bahasa Indonesia dan Inggris, dan dirancang untuk HP terlebih dahulu, karena di situlah kebanyakan orang menyelesaikan urusannya.</p>`,
    },
  },
  contact: {
    en: {
      title: 'Contact — pdf1mb',
      description: 'Get in touch with the pdf1mb team for questions, feedback or bug reports.',
      h1: 'Contact us',
      html: `
<p>Have a question, found a bug, or want to suggest a new tool? We would love to hear from you.</p>
<p>Email: ${mail}</p>
<p>Please do <strong>not</strong> send us your documents. pdf1mb never needs your files, and we cannot help with their contents. If a file does not work, describe the problem (for example the error message, your phone or browser, and the file size) and we will look into it.</p>
<p>We usually reply within a few days.</p>`,
    },
    id: {
      title: 'Kontak — pdf1mb',
      description: 'Hubungi tim pdf1mb untuk pertanyaan, masukan atau laporan masalah.',
      h1: 'Hubungi kami',
      html: `
<p>Punya pertanyaan, menemukan masalah, atau ingin usul alat baru? Kami senang mendengarnya.</p>
<p>Email: ${mail}</p>
<p>Mohon <strong>jangan</strong> mengirim dokumen kamu. pdf1mb tidak pernah membutuhkan file kamu. Kalau ada file yang gagal diproses, ceritakan masalahnya (misalnya pesan error, jenis HP atau browser, dan ukuran file) dan kami akan memeriksanya.</p>
<p>Biasanya kami membalas dalam beberapa hari.</p>`,
    },
  },
  privacy: {
    en: {
      title: 'Privacy Policy — pdf1mb',
      description: 'How pdf1mb handles your data: files are processed in your browser and never uploaded. Information about cookies, Google Analytics and Google AdSense.',
      h1: 'Privacy Policy',
      html: `
<p class="muted">${privacyUpdated.en}</p>
<p>This Privacy Policy explains what information pdf1mb.com (“pdf1mb”, “we”) collects and how it is used.</p>
<h2>1. Your files</h2>
<p>All PDF and image processing happens locally in your web browser. <strong>Your files are never uploaded to our servers or to any third party.</strong> We cannot see, store or access the documents you work with. When you close the page, the files are gone from the page’s memory.</p>
<h2>2. Information collected automatically</h2>
<p>Like most websites, our hosting provider (Cloudflare) may process technical information such as your IP address, browser type and the pages you request, for security and to deliver the site. We may use privacy-friendly, aggregated statistics to understand which tools are popular. We do not try to identify individual visitors.</p>
<p>We use <strong>Google Analytics</strong> to count visits and see which pages and tools are used, so we can improve the site. Google Analytics uses cookies and collects data such as the pages you view, your approximate location (country/city), device and browser type. It never receives your files or their content. You can opt out with the <a href="https://tools.google.com/dlpage/gaoptout" rel="noopener" target="_blank">Google Analytics opt-out browser add-on</a>. Learn more in <a href="https://policies.google.com/privacy" rel="noopener" target="_blank">Google’s Privacy Policy</a>.</p>
<h2>3. Cookies and advertising (Google AdSense)</h2>
<p>We use Google AdSense to show ads, which helps keep pdf1mb free. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this and other websites.</p>
<ul>
<li>Google’s use of advertising cookies enables it and its partners to serve ads to you based on your visits to this site and/or other sites on the Internet.</li>
<li>You may opt out of personalised advertising by visiting <a href="https://www.google.com/settings/ads" rel="noopener" target="_blank">Google Ads Settings</a>. You can also opt out of some third-party vendors’ use of cookies for personalised advertising at <a href="https://www.aboutads.info/choices/" rel="noopener" target="_blank">www.aboutads.info</a>.</li>
<li>Learn more about how Google uses data at <a href="https://policies.google.com/technologies/partner-sites" rel="noopener" target="_blank">How Google uses information from sites or apps that use our services</a>.</li>
</ul>
<p>Visitors from the European Economic Area, the United Kingdom and Switzerland will be asked for consent before personalised ads are shown, through a consent message provided by Google.</p>
<h2>4. Local storage and offline use</h2>
<p>pdf1mb stores the website’s own files in your browser (a “service worker” cache) so that it can load quickly and work offline. We also store small preferences, such as whether you dismissed a language suggestion. This data stays on your device and you can clear it at any time in your browser settings.</p>
<h2>5. Donations</h2>
<p>If you choose to donate, the payment is handled by the donation platform (such as Ko-fi or Saweria) under its own privacy policy. We do not receive your payment card details.</p>
<h2>6. Children</h2>
<p>pdf1mb is a general-audience tool and does not knowingly collect personal information from children.</p>
<h2>7. Changes</h2>
<p>We may update this policy from time to time. The date at the top shows the latest version.</p>
<h2>8. Contact</h2>
<p>Questions about privacy? Email ${mail}.</p>`,
    },
    id: {
      title: 'Kebijakan Privasi — pdf1mb',
      description: 'Cara pdf1mb menangani data kamu: file diproses di browser dan tidak pernah diunggah. Informasi tentang cookie, Google Analytics dan Google AdSense.',
      h1: 'Kebijakan Privasi',
      html: `
<p class="muted">${privacyUpdated.id}</p>
<p>Kebijakan Privasi ini menjelaskan informasi apa yang dikumpulkan oleh pdf1mb.com (“pdf1mb”, “kami”) dan bagaimana informasi tersebut digunakan.</p>
<h2>1. File kamu</h2>
<p>Semua pemrosesan PDF dan gambar berlangsung secara lokal di browser kamu. <strong>File kamu tidak pernah diunggah ke server kami maupun ke pihak ketiga.</strong> Kami tidak dapat melihat, menyimpan atau mengakses dokumen yang kamu olah. Saat halaman ditutup, file hilang dari memori halaman.</p>
<h2>2. Informasi yang dikumpulkan secara otomatis</h2>
<p>Seperti kebanyakan situs, penyedia hosting kami (Cloudflare) dapat memproses informasi teknis seperti alamat IP, jenis browser dan halaman yang diakses, untuk keamanan dan untuk menayangkan situs. Kami dapat menggunakan statistik agregat yang ramah privasi untuk mengetahui alat mana yang paling sering dipakai. Kami tidak berusaha mengidentifikasi pengunjung secara pribadi.</p>
<p>Kami menggunakan <strong>Google Analytics</strong> untuk menghitung kunjungan dan melihat halaman serta alat mana yang dipakai, agar situs bisa terus diperbaiki. Google Analytics menggunakan cookie dan mengumpulkan data seperti halaman yang kamu buka, perkiraan lokasi (negara/kota), serta jenis perangkat dan browser. Google Analytics tidak pernah menerima file kamu maupun isinya. Kamu dapat menolaknya dengan <a href="https://tools.google.com/dlpage/gaoptout?hl=id" rel="noopener" target="_blank">add-on browser untuk menonaktifkan Google Analytics</a>. Pelajari lebih lanjut di <a href="https://policies.google.com/privacy?hl=id" rel="noopener" target="_blank">Kebijakan Privasi Google</a>.</p>
<h2>3. Cookie dan iklan (Google AdSense)</h2>
<p>Kami menggunakan Google AdSense untuk menampilkan iklan, yang membantu pdf1mb tetap gratis. Vendor pihak ketiga, termasuk Google, menggunakan cookie untuk menayangkan iklan berdasarkan kunjungan kamu sebelumnya ke situs ini dan situs lain.</p>
<ul>
<li>Penggunaan cookie iklan oleh Google memungkinkan Google dan mitranya menayangkan iklan kepada kamu berdasarkan kunjungan ke situs ini dan/atau situs lain di Internet.</li>
<li>Kamu dapat menonaktifkan iklan yang dipersonalisasi melalui <a href="https://www.google.com/settings/ads" rel="noopener" target="_blank">Setelan Iklan Google</a>. Kamu juga dapat menonaktifkan penggunaan cookie oleh sebagian vendor pihak ketiga di <a href="https://www.aboutads.info/choices/" rel="noopener" target="_blank">www.aboutads.info</a>.</li>
<li>Pelajari lebih lanjut di <a href="https://policies.google.com/technologies/partner-sites?hl=id" rel="noopener" target="_blank">Cara Google menggunakan informasi dari situs atau aplikasi yang menggunakan layanan kami</a>.</li>
</ul>
<p>Pengunjung dari Wilayah Ekonomi Eropa, Inggris dan Swiss akan dimintai persetujuan sebelum iklan yang dipersonalisasi ditampilkan, melalui pesan persetujuan dari Google.</p>
<h2>4. Penyimpanan lokal dan penggunaan offline</h2>
<p>pdf1mb menyimpan file situs itu sendiri di browser kamu (cache “service worker”) agar cepat dibuka dan bisa dipakai offline. Kami juga menyimpan preferensi kecil, misalnya apakah kamu sudah menutup saran bahasa. Data ini tetap berada di perangkatmu dan bisa dihapus kapan saja lewat pengaturan browser.</p>
<h2>5. Donasi</h2>
<p>Jika kamu berdonasi, pembayaran ditangani oleh platform donasi (seperti Saweria atau Ko-fi) sesuai kebijakan privasi mereka sendiri. Kami tidak menerima data kartu pembayaran kamu.</p>
<h2>6. Anak-anak</h2>
<p>pdf1mb adalah alat untuk umum dan tidak dengan sengaja mengumpulkan informasi pribadi dari anak-anak.</p>
<h2>7. Perubahan</h2>
<p>Kami dapat memperbarui kebijakan ini dari waktu ke waktu. Tanggal di bagian atas menunjukkan versi terbaru.</p>
<h2>8. Kontak</h2>
<p>Ada pertanyaan tentang privasi? Kirim email ke ${mail}.</p>`,
    },
  },
  terms: {
    en: {
      title: 'Terms of Use — pdf1mb',
      description: 'The terms that apply when you use the free PDF tools on pdf1mb.com.',
      h1: 'Terms of Use',
      html: `
<p class="muted">${updated.en}</p>
<p>By using pdf1mb.com you agree to these terms. If you do not agree, please do not use the site.</p>
<h2>1. The service</h2>
<p>pdf1mb provides free tools to compress, merge, split, rotate and convert PDF files. The tools run in your browser. We may change, add or remove features at any time.</p>
<h2>2. Your content</h2>
<p>You keep all rights to your files. Because files are processed on your device, we never receive them. You are responsible for making sure you have the right to use and modify the documents you process.</p>
<h2>3. Acceptable use</h2>
<p>Do not use pdf1mb for anything illegal, to infringe other people’s rights, or to try to disrupt or attack the website.</p>
<h2>4. No warranty</h2>
<p>pdf1mb is provided “as is”, without warranties of any kind. We do our best to make the tools reliable, but we cannot guarantee that every file will be processed correctly. <strong>Always keep a copy of your original file</strong> and check the result before you rely on it.</p>
<h2>5. Limitation of liability</h2>
<p>To the fullest extent permitted by law, pdf1mb is not liable for any loss or damage arising from the use of the site, including lost data or a rejected document.</p>
<h2>6. Advertising and links</h2>
<p>The site shows ads from third parties and may link to other websites. We are not responsible for their content or practices.</p>
<h2>7. Changes</h2>
<p>We may update these terms. Continued use of the site means you accept the updated terms.</p>
<h2>8. Contact</h2>
<p>Questions? Email ${mail}.</p>`,
    },
    id: {
      title: 'Ketentuan Penggunaan — pdf1mb',
      description: 'Ketentuan yang berlaku saat kamu menggunakan alat PDF gratis di pdf1mb.com.',
      h1: 'Ketentuan Penggunaan',
      html: `
<p class="muted">${updated.id}</p>
<p>Dengan menggunakan pdf1mb.com, kamu menyetujui ketentuan ini. Jika tidak setuju, mohon jangan menggunakan situs ini.</p>
<h2>1. Layanan</h2>
<p>pdf1mb menyediakan alat gratis untuk mengompres, menggabung, memisah, memutar dan mengubah file PDF. Alat-alat ini berjalan di browser kamu. Kami dapat mengubah, menambah atau menghapus fitur sewaktu-waktu.</p>
<h2>2. Konten kamu</h2>
<p>Semua hak atas file tetap milik kamu. Karena file diproses di perangkatmu, kami tidak pernah menerimanya. Kamu bertanggung jawab memastikan bahwa kamu berhak menggunakan dan mengubah dokumen yang diproses.</p>
<h2>3. Penggunaan yang wajar</h2>
<p>Jangan gunakan pdf1mb untuk hal yang melanggar hukum, melanggar hak orang lain, atau untuk mencoba mengganggu atau menyerang situs.</p>
<h2>4. Tanpa jaminan</h2>
<p>pdf1mb disediakan “sebagaimana adanya” tanpa jaminan apa pun. Kami berusaha agar alat ini andal, tetapi tidak bisa menjamin setiap file akan diproses dengan benar. <strong>Selalu simpan salinan file asli</strong> dan periksa hasilnya sebelum digunakan.</p>
<h2>5. Batasan tanggung jawab</h2>
<p>Sejauh diizinkan hukum, pdf1mb tidak bertanggung jawab atas kerugian yang timbul dari penggunaan situs ini, termasuk data yang hilang atau dokumen yang ditolak.</p>
<h2>6. Iklan dan tautan</h2>
<p>Situs ini menampilkan iklan dari pihak ketiga dan dapat menautkan ke situs lain. Kami tidak bertanggung jawab atas konten atau praktik mereka.</p>
<h2>7. Perubahan</h2>
<p>Kami dapat memperbarui ketentuan ini. Dengan tetap menggunakan situs, kamu menyetujui ketentuan yang diperbarui.</p>
<h2>8. Kontak</h2>
<p>Ada pertanyaan? Kirim email ke ${mail}.</p>`,
    },
  },
};
