import type { Lang } from './ui';

export interface FAQ { q: string; a: string }
export interface ToolText {
  name: string; // short name for cards and nav
  short: string; // one line for cards
  title: string; // <title>
  description: string; // meta description
  h1: string; // wrap the highlighted words in *stars* (shown in blue)
  intro: string;
  steps: string[];
  about: { h: string; p: string[] }[];
  faq: FAQ[];
}
export interface Tool {
  slug: string;
  icon: string; // key into icons in components/Icon.astro
  text: Record<Lang, ToolText>;
}

const privacyFaqEn: FAQ = {
  q: 'Are my files uploaded to a server?',
  a: 'No. pdf1mb works entirely inside your browser. Your files are read and processed on your own device and are never sent to us or anyone else. You can even turn off your internet after the page loads and it still works.',
};
const privacyFaqId: FAQ = {
  q: 'Apakah file saya diunggah ke server?',
  a: 'Tidak. pdf1mb bekerja sepenuhnya di dalam browser. File kamu dibaca dan diproses di perangkatmu sendiri dan tidak pernah dikirim ke kami atau pihak lain. Setelah halaman terbuka, kamu bahkan bisa mematikan internet dan alat ini tetap jalan.',
};
const freeFaqEn: FAQ = {
  q: 'Is pdf1mb really free?',
  a: 'Yes. There is no sign-up, no watermark and no daily limit. The site is supported by ads and by optional tips.',
};
const freeFaqId: FAQ = {
  q: 'Apakah pdf1mb benar-benar gratis?',
  a: 'Ya. Tanpa daftar akun, tanpa watermark, dan tanpa batas harian. Situs ini dibiayai oleh iklan dan tip sukarela.',
};

export const TOOLS: Tool[] = [
  {
    slug: 'compress-pdf',
    icon: 'compress',
    text: {
      en: {
        name: 'Compress PDF',
        short: 'Shrink a PDF to 1MB, 500KB, 200KB or any size you need.',
        title: 'Compress PDF to 1MB, 500KB or 200KB — Free & Private | pdf1mb',
        description:
          'Reduce PDF file size to 1MB, 500KB, 200KB or a custom size. Free, no upload, no sign-up. Works on phone and computer, right in your browser.',
        h1: 'Compress PDF to *the size you need*',
        intro:
          'Shrink a PDF to 1MB, 200KB or any size, right on your device.',
        steps: [
          'Choose one or more PDF files.',
          'Slide to the maximum size you need, for example 1MB or 500KB.',
          'Tap “Compress PDF” and download the result, or all files as a ZIP.',
        ],
        about: [
          {
            h: 'Two ways to compress',
            p: [
              '<strong>Light mode</strong> looks for photos and scanned images inside the PDF and saves them again at a lower quality and resolution. Text, links and vector graphics are left untouched, so the document stays sharp and you can still select and search the text. This works best for PDFs that contain photos or scans, and it may not shrink a PDF that is mostly text.',
              '<strong>Maximum mode</strong> turns every page into a carefully compressed JPEG image and builds a new PDF from those images. It almost always reaches small targets like 200KB, which is perfect for government portals, school registrations and job sites with strict upload limits. The trade-off is that the text becomes part of the image and can no longer be selected.',
            ],
          },
          {
            h: 'Hit an exact size limit',
            p: [
              'Many websites only accept files under 1MB, 500KB or even 200KB. Instead of guessing a quality level, just pick the limit. In Maximum mode pdf1mb shares the size budget across pages and lowers the quality only as much as needed, so you get the best-looking file that still fits.',
            ],
          },
          {
            h: 'Private by design',
            p: [
              'Other compressors upload your documents to their servers. pdf1mb does not. Your ID card scans, certificates and contracts stay on your device the whole time.',
            ],
          },
        ],
        faq: [
          privacyFaqEn,
          {
            q: 'Which mode should I choose?',
            a: 'Usually none: the default Automatic mode tries Light first so text stays selectable, and switches to Maximum only when that is needed to reach your size. You can pick a mode yourself under Advanced settings.',
          },
          {
            q: 'Why did Light mode not reach my target?',
            a: 'Light mode can only shrink images inside the PDF. If the size comes mostly from fonts or text, there is little to compress. Switch to Maximum mode to reach the target.',
          },
          {
            q: 'Can I compress several PDFs at once?',
            a: 'Yes. Select several files and they are compressed one after another with the same settings. You can download them one by one or all together in a ZIP file.',
          },
          {
            q: 'Will the quality drop?',
            a: 'Some quality loss is the price of a smaller file. pdf1mb only lowers the quality as much as needed to reach your target, so pick the largest size the website accepts for the best result.',
          },
          freeFaqEn,
        ],
      },
      id: {
        name: 'Kompres PDF',
        short: 'Kecilkan PDF jadi 1MB, 500KB, 200KB atau ukuran berapa pun.',
        title: 'Kompres PDF ke 1MB, 500KB, 200KB — Gratis & Aman | pdf1mb',
        description:
          'Kecilkan ukuran PDF jadi 1MB, 500KB, 200KB atau ukuran sendiri. Gratis, tanpa upload, tanpa daftar. Bisa di HP dan laptop langsung dari browser.',
        h1: 'Kompres PDF *sesuai ukuran* yang kamu butuhkan',
        intro:
          'Kecilkan PDF jadi 1MB, 200KB atau ukuran apa pun, langsung di perangkatmu.',
        steps: [
          'Pilih satu atau beberapa file PDF.',
          'Geser slider ke ukuran maksimal yang kamu butuhkan, misalnya 1MB atau 500KB.',
          'Ketuk “Kompres PDF”, lalu unduh hasilnya satu per satu atau sekaligus dalam ZIP.',
        ],
        about: [
          {
            h: 'Dua cara mengompres',
            p: [
              '<strong>Mode Ringan</strong> mencari foto dan hasil scan di dalam PDF, lalu menyimpannya ulang dengan kualitas dan resolusi yang lebih rendah. Teks, tautan dan grafik vektor tidak disentuh, jadi dokumen tetap tajam dan teksnya masih bisa disalin dan dicari. Cocok untuk PDF yang berisi foto atau scan, tapi kurang efektif untuk PDF yang isinya hampir semua teks.',
              '<strong>Mode Maksimal</strong> mengubah setiap halaman menjadi gambar JPEG yang dikompres, lalu menyusunnya kembali menjadi PDF baru. Mode ini hampir selalu bisa mencapai target kecil seperti 200KB, cocok untuk portal pemerintah, pendaftaran sekolah, SSCASN dan situs lowongan kerja yang membatasi ukuran file. Konsekuensinya, teks menjadi bagian dari gambar dan tidak bisa disalin lagi.',
            ],
          },
          {
            h: 'Pas dengan batas ukuran',
            p: [
              'Banyak situs hanya menerima file di bawah 1MB, 500KB atau bahkan 200KB. Tidak perlu menebak-nebak kualitas, cukup pilih batasnya. Di mode Maksimal, pdf1mb membagi “jatah” ukuran ke setiap halaman dan hanya menurunkan kualitas seperlunya, jadi hasilnya tetap sebagus mungkin tapi muat.',
            ],
          },
          {
            h: 'Privasi terjaga',
            p: [
              'Situs kompres lain mengunggah dokumenmu ke server mereka. pdf1mb tidak. Scan KTP, ijazah, sertifikat dan kontrakmu tetap berada di perangkatmu sendiri.',
            ],
          },
        ],
        faq: [
          privacyFaqId,
          {
            q: 'Mode mana yang sebaiknya dipilih?',
            a: 'Biasanya tidak perlu memilih: mode Otomatis mencoba mode Ringan dulu agar teks tetap bisa disalin, dan baru pindah ke mode Maksimal kalau itu perlu untuk mencapai ukuranmu. Kamu tetap bisa memilih mode sendiri di Pengaturan lanjutan.',
          },
          {
            q: 'Kenapa mode Ringan tidak mencapai target?',
            a: 'Mode Ringan hanya bisa mengecilkan gambar di dalam PDF. Kalau ukuran file kebanyakan berasal dari font atau teks, tidak banyak yang bisa dikecilkan. Pakai mode Maksimal untuk mencapai target.',
          },
          {
            q: 'Bisa kompres banyak PDF sekaligus?',
            a: 'Bisa. Pilih beberapa file dan semuanya akan dikompres berurutan dengan pengaturan yang sama. Hasilnya bisa diunduh satu per satu atau sekaligus dalam satu file ZIP.',
          },
          {
            q: 'Apakah kualitasnya akan turun?',
            a: 'Sedikit penurunan kualitas adalah harga untuk file yang lebih kecil. pdf1mb hanya menurunkan kualitas seperlunya untuk mencapai target, jadi pilih ukuran terbesar yang diterima situs tujuan agar hasilnya paling bagus.',
          },
          freeFaqId,
        ],
      },
    },
  },
  {
    slug: 'compress-image',
    icon: 'shrinkImage',
    text: {
      en: {
        name: 'Compress image',
        short: 'Shrink a JPG, PNG or WebP to 200KB, 100KB or any size, and resize it.',
        title: 'Compress Image to 200KB, 100KB or Any Size — Resize in px or cm | pdf1mb',
        description:
          'Compress JPG, PNG and WebP images to 500KB, 200KB, 100KB or a custom size, and resize them in pixels or centimetres. Free, no upload, works on your phone.',
        h1: 'Compress images to *the size you need*',
        intro:
          'Shrink photos to 200KB, 100KB or any size, and resize them in px or cm.',
        steps: [
          'Choose one or more images (JPG, PNG, WebP or iPhone HEIC).',
          'Pick the maximum size, for example 200 KB, and if needed a new size in pixels or centimetres.',
          'Tap “Compress image” and download each picture, or all of them as a ZIP.',
        ],
        about: [
          {
            h: 'Made for upload limits',
            p: [
              'Registration, scholarship and job application forms often only accept photos under 500KB, 200KB or even 100KB. Pick the limit and pdf1mb lowers the image quality step by step, and the resolution only if needed, until each picture fits. You get the sharpest result that is still under the limit.',
              'The result is a <strong>JPG</strong> by default, because almost every form accepts it. You can also keep the original format or save as PNG or WebP. PNG has no quality setting, so to reach a limit pdf1mb makes the picture smaller instead.',
            ],
          },
          {
            h: 'Resize in pixels or centimetres',
            p: [
              'Some forms ask for an exact size, such as 400 × 600 pixels, or a printed photo size such as <strong>3 × 4 cm</strong> or <strong>4 × 6 cm</strong>. Fill in one side to keep the proportions, or both sides for an exact size. With both sides, pdf1mb crops the centre of the photo so nothing gets stretched.',
              'For centimetres, choose the print resolution: 300 DPI is the usual choice for printed photos, 150 DPI gives a smaller file. JPG files also store this resolution, so they print at the right size.',
            ],
          },
          {
            h: 'Need a PDF instead?',
            p: [
              'Put your photos into one document with <a href="../jpg-to-pdf/">JPG to PDF</a>, and shrink an existing PDF with <a href="../compress-pdf/">Compress PDF</a>.',
            ],
          },
        ],
        faq: [
          privacyFaqEn,
          {
            q: 'Will the photo look worse?',
            a: 'A little, at small sizes. 500 KB is still sharp for most uses, and 200 KB is fine for ID photos, passport-style photos and photos of documents. Zoom in on the result to check that names and numbers are still clear.',
          },
          {
            q: 'Why is my 100 KB photo smaller in pixels than the original?',
            a: 'When lower quality alone is not enough to reach the limit, pdf1mb reduces the resolution too. The new size in pixels is shown under each result.',
          },
          {
            q: 'Can I compress iPhone HEIC photos?',
            a: 'Yes. HEIC photos are read in your browser and saved as JPG, PNG or WebP. See also <a href="../heic-to-jpg/">HEIC to JPG</a>.',
          },
          freeFaqEn,
        ],
      },
      id: {
        name: 'Kompres gambar',
        short: 'Kecilkan JPG, PNG atau WebP ke 200KB, 100KB atau ukuran berapa pun, lalu ubah ukurannya.',
        title: 'Kompres Foto ke 200KB, 100KB atau Ukuran Bebas — Ubah Ukuran px dan cm | pdf1mb',
        description:
          'Kompres foto JPG, PNG dan WebP ke 500KB, 200KB, 100KB atau ukuran sendiri, dan ubah ukurannya dalam piksel atau sentimeter, misalnya pas foto 3x4. Gratis, tanpa upload, langsung dari HP.',
        h1: 'Kompres foto *sesuai ukuran yang diminta*',
        intro:
          'Kecilkan foto ke 200KB, 100KB atau ukuran berapa pun, dan ubah ukurannya dalam px atau cm.',
        steps: [
          'Pilih satu atau beberapa gambar (JPG, PNG, WebP atau HEIC dari iPhone).',
          'Pilih ukuran maksimal, misalnya 200 KB, dan kalau perlu ukuran baru dalam piksel atau sentimeter.',
          'Ketuk “Kompres gambar” lalu unduh tiap gambar, atau semuanya sekaligus dalam ZIP.',
        ],
        about: [
          {
            h: 'Pas untuk batas ukuran upload',
            p: [
              'Formulir pendaftaran CPNS, sekolah, beasiswa dan lamaran kerja sering hanya menerima foto di bawah 500KB, 200KB atau bahkan 100KB. Pilih batasnya, lalu pdf1mb menurunkan kualitas foto sedikit demi sedikit, dan baru mengecilkan resolusinya kalau perlu, sampai setiap foto pas. Hasilnya foto paling tajam yang masih di bawah batas.',
              'Secara bawaan hasilnya <strong>JPG</strong>, format yang diterima hampir semua formulir. Kamu juga bisa memakai format asli, atau menyimpan sebagai PNG atau WebP. PNG tidak punya pengaturan kualitas, jadi untuk mencapai batas ukuran, pdf1mb mengecilkan resolusinya.',
            ],
          },
          {
            h: 'Ubah ukuran dalam piksel atau sentimeter',
            p: [
              'Ada formulir yang meminta ukuran persis, misalnya 400 × 600 piksel, atau ukuran cetak seperti pas foto <strong>3 × 4 cm</strong> dan <strong>4 × 6 cm</strong>. Isi satu sisi supaya proporsinya tetap, atau isi keduanya untuk ukuran persis. Kalau keduanya diisi, pdf1mb memotong bagian tengah foto supaya tidak gepeng atau melar.',
              'Untuk sentimeter, pilih resolusi cetak: 300 DPI biasa dipakai untuk foto cetak, 150 DPI membuat file lebih kecil. File JPG juga menyimpan resolusi ini, jadi ukurannya pas saat dicetak.',
            ],
          },
          {
            h: 'Butuh PDF?',
            p: [
              'Gabungkan foto jadi satu dokumen dengan <a href="../jpg-to-pdf/">JPG ke PDF</a>, dan kecilkan PDF yang sudah ada dengan <a href="../compress-pdf/">Kompres PDF</a>.',
            ],
          },
        ],
        faq: [
          privacyFaqId,
          {
            q: 'Apakah fotonya jadi jelek?',
            a: 'Sedikit, kalau ukurannya sangat kecil. 500 KB masih tajam untuk kebanyakan keperluan, dan 200 KB cukup untuk foto KTP, pas foto dan foto dokumen. Perbesar hasilnya untuk memastikan nama dan angka masih terbaca.',
          },
          {
            q: 'Kenapa foto 100 KB saya jadi lebih kecil resolusinya?',
            a: 'Kalau menurunkan kualitas saja belum cukup untuk mencapai batas, pdf1mb ikut mengecilkan resolusinya. Ukuran baru dalam piksel tampil di bawah setiap hasil.',
          },
          {
            q: 'Bisa untuk foto HEIC dari iPhone?',
            a: 'Bisa. Foto HEIC dibaca langsung di browser lalu disimpan sebagai JPG, PNG atau WebP. Lihat juga <a href="../heic-to-jpg/">HEIC ke JPG</a>.',
          },
          freeFaqId,
        ],
      },
    },
  },
  {
    slug: 'merge-pdf',
    icon: 'merge',
    text: {
      en: {
        name: 'Merge PDF',
        short: 'Combine several PDFs into one file, in the order you want.',
        title: 'Merge PDF Files Online — Free, No Upload | pdf1mb',
        description:
          'Combine multiple PDF files into one document. Reorder files before merging. Free, private and works offline in your browser.',
        h1: 'Merge PDF files *into one*',
        intro:
          'Join CVs, certificates and scans into one tidy PDF.',
        steps: [
          'Choose two or more PDF files.',
          'Use the arrows to put them in the right order.',
          'Tap “Merge PDF” and download the combined file.',
        ],
        about: [
          {
            h: 'Why merge PDFs?',
            p: [
              'Many application forms ask for “one PDF file” that contains all of your documents. Instead of printing and scanning everything again, merge the PDFs you already have. Every page keeps its original quality, text and size.',
            ],
          },
          {
            h: 'Fast and private',
            p: [
              'Merging happens instantly in your browser, even with large files, because nothing needs to be uploaded. If the merged file is too large for the website, run it through <a href="../compress-pdf/">Compress PDF</a> afterwards.',
            ],
          },
        ],
        faq: [
          privacyFaqEn,
          {
            q: 'Is there a limit on the number of files?',
            a: 'There is no fixed limit. The only limit is your device’s memory, so very large batches may be slow on older phones.',
          },
          {
            q: 'Will the quality change after merging?',
            a: 'No. Pages are copied as they are, without re-compressing anything.',
          },
          {
            q: 'Can I merge images too?',
            a: 'This tool merges PDFs. To turn photos into a PDF, use JPG to PDF first, then merge the result with your other PDFs.',
          },
          freeFaqEn,
        ],
      },
      id: {
        name: 'Gabung PDF',
        short: 'Gabungkan beberapa PDF jadi satu file dengan urutan sesukamu.',
        title: 'Gabungkan PDF Online — Gratis, Tanpa Upload | pdf1mb',
        description:
          'Gabungkan banyak file PDF menjadi satu dokumen. Atur urutan sebelum digabung. Gratis, aman, dan bisa offline langsung di browser.',
        h1: 'Gabungkan file PDF *jadi satu*',
        intro:
          'Satukan CV, ijazah dan hasil scan jadi satu PDF yang rapi.',
        steps: [
          'Pilih dua file PDF atau lebih.',
          'Gunakan tombol panah untuk mengatur urutan.',
          'Ketuk “Gabungkan PDF” dan unduh file hasilnya.',
        ],
        about: [
          {
            h: 'Kenapa perlu menggabung PDF?',
            p: [
              'Banyak formulir pendaftaran meminta “satu file PDF” yang berisi semua dokumen. Daripada mencetak dan scan ulang, cukup gabungkan PDF yang sudah ada. Setiap halaman tetap dengan kualitas, teks dan ukuran aslinya.',
            ],
          },
          {
            h: 'Cepat dan aman',
            p: [
              'Proses penggabungan berjalan seketika di browser, bahkan untuk file besar, karena tidak ada yang perlu diunggah. Kalau hasilnya terlalu besar untuk situs tujuan, kecilkan dengan <a href="../compress-pdf/">Kompres PDF</a>.',
            ],
          },
        ],
        faq: [
          privacyFaqId,
          {
            q: 'Ada batas jumlah file?',
            a: 'Tidak ada batas tetap. Batasnya hanya memori perangkatmu, jadi menggabung sangat banyak file bisa terasa lambat di HP lama.',
          },
          {
            q: 'Apakah kualitas berubah setelah digabung?',
            a: 'Tidak. Halaman disalin apa adanya tanpa dikompres ulang.',
          },
          {
            q: 'Bisa menggabungkan gambar juga?',
            a: 'Alat ini untuk PDF. Untuk mengubah foto jadi PDF, pakai JPG ke PDF dulu, lalu gabungkan hasilnya dengan PDF lain.',
          },
          freeFaqId,
        ],
      },
    },
  },
  {
    slug: 'split-pdf',
    icon: 'split',
    text: {
      en: {
        name: 'Split PDF',
        short: 'Extract pages or split a PDF into several files.',
        title: 'Split PDF — Extract Pages Online for Free | pdf1mb',
        description:
          'Split a PDF into single pages or custom ranges, or extract only the pages you need. Free, private, no upload.',
        h1: 'Split a PDF or *extract pages*',
        intro:
          'Take out the pages you need, or save every page as its own PDF.',
        steps: [
          'Choose a PDF file.',
          'Pick how to split: every page, custom ranges, or selected pages.',
          'Tap “Split PDF” and download the files.',
        ],
        about: [
          {
            h: 'Three ways to split',
            p: [
              '<strong>Every page</strong> creates one PDF per page, delivered in a ZIP file. <strong>Custom ranges</strong> lets you type ranges like <code>1-3, 5, 8-10</code>, and each range becomes its own PDF. <strong>Selected pages</strong> lets you tap the pages you want and saves them together in one new PDF.',
            ],
          },
          {
            h: 'Nothing is lost',
            p: [
              'Pages are copied exactly as they are. Text stays selectable and images keep their original quality.',
            ],
          },
        ],
        faq: [
          privacyFaqEn,
          {
            q: 'How do I write page ranges?',
            a: 'Separate ranges with commas. Use a dash for a range. For example, “1-3, 5, 8-10” creates three PDFs: pages 1 to 3, page 5, and pages 8 to 10.',
          },
          {
            q: 'Can I extract just one page?',
            a: 'Yes. Choose “Extract selected pages”, tap the page, and save.',
          },
          freeFaqEn,
        ],
      },
      id: {
        name: 'Pisah PDF',
        short: 'Ambil halaman tertentu atau pisahkan PDF jadi beberapa file.',
        title: 'Pisahkan PDF — Ambil Halaman PDF Gratis | pdf1mb',
        description:
          'Pisahkan PDF per halaman atau rentang halaman, atau ambil hanya halaman yang dibutuhkan. Gratis, aman, tanpa upload.',
        h1: 'Pisahkan PDF atau *ambil halaman tertentu*',
        intro:
          'Ambil halaman yang dibutuhkan, atau jadikan tiap halaman PDF sendiri.',
        steps: [
          'Pilih satu file PDF.',
          'Pilih cara memisah: per halaman, rentang sendiri, atau halaman terpilih.',
          'Ketuk “Pisahkan PDF” dan unduh hasilnya.',
        ],
        about: [
          {
            h: 'Tiga cara memisah',
            p: [
              '<strong>Setiap halaman</strong> membuat satu PDF untuk tiap halaman, dikemas dalam ZIP. <strong>Rentang sendiri</strong> memungkinkan kamu mengetik rentang seperti <code>1-3, 5, 8-10</code>, dan setiap rentang jadi PDF sendiri. <strong>Halaman terpilih</strong> memungkinkan kamu mengetuk halaman yang diinginkan lalu menyimpannya bersama dalam satu PDF baru.',
            ],
          },
          {
            h: 'Tidak ada yang hilang',
            p: [
              'Halaman disalin persis seperti aslinya. Teks tetap bisa disalin dan gambar tetap dengan kualitas aslinya.',
            ],
          },
        ],
        faq: [
          privacyFaqId,
          {
            q: 'Bagaimana cara menulis rentang halaman?',
            a: 'Pisahkan dengan koma, dan gunakan tanda strip untuk rentang. Contoh “1-3, 5, 8-10” menghasilkan tiga PDF: halaman 1 sampai 3, halaman 5, dan halaman 8 sampai 10.',
          },
          {
            q: 'Bisa ambil satu halaman saja?',
            a: 'Bisa. Pilih “Ambil halaman terpilih”, ketuk halamannya, lalu simpan.',
          },
          freeFaqId,
        ],
      },
    },
  },
  {
    slug: 'pdf-to-jpg',
    icon: 'image',
    text: {
      en: {
        name: 'PDF to JPG',
        short: 'Turn each PDF page into a JPG image.',
        title: 'PDF to JPG Converter — Free, High Quality | pdf1mb',
        description:
          'Convert PDF pages to JPG images in standard or high quality. Download one page or all pages as a ZIP. Free and private.',
        h1: 'Convert PDF to *JPG images*',
        intro:
          'Save each PDF page as a JPG, ready for WhatsApp or slides.',
        steps: [
          'Choose a PDF file.',
          'Pick the image quality.',
          'Tap “Convert to JPG” and download single pages or a ZIP of all pages.',
        ],
        about: [
          {
            h: 'Choose the right quality',
            p: [
              '<strong>Small (72 DPI)</strong> is great for quick previews and chat apps. <strong>Standard (150 DPI)</strong> is sharp on any phone or laptop screen. <strong>High (300 DPI)</strong> is print quality, but files are larger.',
            ],
          },
        ],
        faq: [
          privacyFaqEn,
          {
            q: 'Can I convert only one page?',
            a: 'Yes. After converting, every page has its own download button.',
          },
          {
            q: 'Why are the images large at 300 DPI?',
            a: 'Higher DPI means more pixels. Use 150 DPI for screens and 300 DPI only for printing.',
          },
          freeFaqEn,
        ],
      },
      id: {
        name: 'PDF ke JPG',
        short: 'Ubah setiap halaman PDF menjadi gambar JPG.',
        title: 'Ubah PDF ke JPG — Gratis, Kualitas Tinggi | pdf1mb',
        description:
          'Ubah halaman PDF menjadi gambar JPG dengan kualitas standar atau tinggi. Unduh satu halaman atau semuanya dalam ZIP. Gratis dan aman.',
        h1: 'Ubah PDF menjadi *gambar JPG*',
        intro:
          'Simpan tiap halaman PDF jadi JPG, siap dikirim lewat WhatsApp.',
        steps: [
          'Pilih satu file PDF.',
          'Pilih kualitas gambar.',
          'Ketuk “Ubah ke JPG” lalu unduh per halaman atau semuanya dalam ZIP.',
        ],
        about: [
          {
            h: 'Pilih kualitas yang pas',
            p: [
              '<strong>Kecil (72 DPI)</strong> cocok untuk pratinjau dan aplikasi chat. <strong>Standar (150 DPI)</strong> tajam di layar HP maupun laptop. <strong>Tinggi (300 DPI)</strong> berkualitas cetak, tapi ukuran filenya lebih besar.',
            ],
          },
        ],
        faq: [
          privacyFaqId,
          {
            q: 'Bisa mengubah satu halaman saja?',
            a: 'Bisa. Setelah diubah, setiap halaman punya tombol unduh sendiri.',
          },
          {
            q: 'Kenapa gambar 300 DPI ukurannya besar?',
            a: 'DPI lebih tinggi berarti piksel lebih banyak. Pakai 150 DPI untuk layar dan 300 DPI hanya untuk dicetak.',
          },
          freeFaqId,
        ],
      },
    },
  },
  {
    slug: 'jpg-to-pdf',
    icon: 'doc',
    text: {
      en: {
        name: 'JPG to PDF',
        short: 'Turn photos and scans into a single PDF.',
        title: 'JPG to PDF Converter — Photos to PDF for Free | pdf1mb',
        description:
          'Convert JPG, PNG and WebP images into one PDF. Choose A4 or Letter, margins and orientation. Free, private, works on mobile.',
        h1: 'Convert JPG images *to PDF*',
        intro:
          'Turn phone photos of a document into one neat PDF.',
        steps: [
          'Choose your images.',
          'Put them in order and pick a page size and margin.',
          'Tap “Create PDF” and download it.',
        ],
        about: [
          {
            h: 'Neat pages every time',
            p: [
              'Choose <strong>A4</strong> or <strong>Letter</strong> to place each photo on a standard page, centred and scaled to fit, or keep the page the same size as the image. Phone photos are automatically turned the right way up.',
              'If the PDF is too large for a website, use <a href="../compress-pdf/">Compress PDF</a> afterwards to bring it under 1MB or 200KB.',
            ],
          },
        ],
        faq: [
          privacyFaqEn,
          {
            q: 'Which image formats are supported?',
            a: 'JPG, PNG and WebP, plus HEIC photos from iPhone. For a PDF made only of iPhone photos, see <a href="../heic-to-pdf/">HEIC to PDF</a>.',
          },
          {
            q: 'How do I scan a document with my phone?',
            a: 'Take a photo of each page in good light, holding the phone straight above the paper. Then choose all the photos here and create the PDF.',
          },
          freeFaqEn,
        ],
      },
      id: {
        name: 'JPG ke PDF',
        short: 'Ubah foto dan hasil scan menjadi satu PDF.',
        title: 'Ubah JPG ke PDF — Foto Jadi PDF Gratis | pdf1mb',
        description:
          'Ubah gambar JPG, PNG dan WebP menjadi satu PDF. Pilih A4 atau Letter, margin dan orientasi. Gratis, aman, bisa di HP.',
        h1: 'Ubah gambar JPG *menjadi PDF*',
        intro:
          'Ubah foto dokumen dari HP jadi satu PDF yang rapi.',
        steps: [
          'Pilih gambar-gambarmu.',
          'Atur urutannya, lalu pilih ukuran halaman dan margin.',
          'Ketuk “Buat PDF” dan unduh hasilnya.',
        ],
        about: [
          {
            h: 'Halaman selalu rapi',
            p: [
              'Pilih <strong>A4</strong> atau <strong>Letter</strong> supaya setiap foto ditempatkan di halaman standar, di tengah dan menyesuaikan ukuran, atau biarkan ukuran halaman sama dengan gambar. Foto dari HP otomatis diputar ke arah yang benar.',
              'Kalau PDF terlalu besar untuk situs tujuan, kecilkan dengan <a href="../compress-pdf/">Kompres PDF</a> sampai di bawah 1MB atau 200KB.',
            ],
          },
        ],
        faq: [
          privacyFaqId,
          {
            q: 'Format gambar apa saja yang didukung?',
            a: 'JPG, PNG dan WebP, juga foto HEIC dari iPhone. Untuk PDF dari foto iPhone, lihat <a href="../heic-to-pdf/">HEIC ke PDF</a>.',
          },
          {
            q: 'Bagaimana cara scan dokumen pakai HP?',
            a: 'Foto setiap halaman di tempat yang terang, dengan HP lurus di atas kertas. Lalu pilih semua fotonya di sini dan buat PDF.',
          },
          freeFaqId,
        ],
      },
    },
  },
  {
    slug: 'heic-to-jpg',
    icon: 'camera',
    text: {
      en: {
        name: 'HEIC to JPG',
        short: 'Turn iPhone photos into JPG that every site accepts.',
        title: 'HEIC to JPG Converter — iPhone Photos to JPG Free | pdf1mb',
        description:
          'Convert HEIC photos from iPhone to JPG in your browser. Batch convert, download as ZIP, and shrink each photo under 1MB, 500KB or 200KB. Free, no upload.',
        h1: 'Convert HEIC *to JPG*',
        intro:
          'Turn iPhone photos into JPG that every website accepts.',
        steps: [
          'Choose one or more HEIC photos.',
          'Pick “Best quality” or a maximum size such as 200 KB.',
          'Tap “Convert to JPG” and download each photo, or all of them as a ZIP.',
        ],
        about: [
          {
            h: 'Why do websites reject HEIC?',
            p: [
              'HEIC (also called HEIF) is the photo format iPhones use since iOS 11. It saves space, but most upload forms, Windows apps and older Android phones only accept <strong>JPG</strong> or PNG. Converting to JPG fixes the “file type not supported” error.',
              'Many registration and application forms also limit photo size, for example to 200 KB or 500 KB. Choose a maximum size and pdf1mb lowers the JPG quality, and the resolution only if needed, until each photo fits.',
            ],
          },
          {
            h: 'Need a PDF instead?',
            p: [
              'Use <a href="../heic-to-pdf/">HEIC to PDF</a> to put several iPhone photos into one PDF document, for example the pages of a scanned form.',
            ],
          },
        ],
        faq: [
          privacyFaqEn,
          {
            q: 'Will the photo lose quality?',
            a: 'With “Best quality” the JPG looks the same as the original. A smaller maximum size lowers quality a little; 500 KB is still sharp for most uses, 200 KB is fine for ID and profile photos.',
          },
          {
            q: 'Why does the first photo take a few seconds?',
            a: 'Most browsers cannot read HEIC on their own, so pdf1mb loads a HEIC decoder the first time you convert. After that it is saved in your browser and works even offline. Safari on iPhone and Mac reads HEIC directly.',
          },
          {
            q: 'Can I stop my iPhone from taking HEIC photos?',
            a: 'Yes. Open Settings → Camera → Formats and choose “Most Compatible”. New photos are then saved as JPG. Photos you already took stay HEIC, so convert them here.',
          },
          freeFaqEn,
        ],
      },
      id: {
        name: 'HEIC ke JPG',
        short: 'Ubah foto iPhone jadi JPG yang diterima semua situs.',
        title: 'Ubah HEIC ke JPG — Foto iPhone Jadi JPG Gratis | pdf1mb',
        description:
          'Ubah foto HEIC dari iPhone ke JPG langsung di browser. Bisa banyak sekaligus, unduh ZIP, dan kecilkan tiap foto di bawah 1MB, 500KB atau 200KB. Gratis, tanpa upload.',
        h1: 'Ubah HEIC *ke JPG*',
        intro:
          'Ubah foto iPhone jadi JPG yang diterima semua situs pendaftaran.',
        steps: [
          'Pilih satu atau beberapa foto HEIC.',
          'Pilih “Kualitas terbaik” atau ukuran maksimal, misalnya 200 KB.',
          'Ketuk “Ubah ke JPG” lalu unduh tiap foto, atau semuanya sekaligus dalam ZIP.',
        ],
        about: [
          {
            h: 'Kenapa file HEIC ditolak?',
            p: [
              'HEIC (atau HEIF) adalah format foto bawaan iPhone sejak iOS 11. Ukurannya hemat, tapi kebanyakan formulir upload, aplikasi Windows dan HP Android lama hanya menerima <strong>JPG</strong> atau PNG. Mengubahnya ke JPG mengatasi pesan “format file tidak didukung”.',
              'Banyak formulir pendaftaran juga membatasi ukuran foto, misalnya maksimal 200 KB atau 500 KB. Pilih ukuran maksimal, lalu pdf1mb menurunkan kualitas JPG (dan resolusinya bila perlu) sampai setiap foto pas.',
            ],
          },
          {
            h: 'Butuh PDF?',
            p: [
              'Pakai <a href="../heic-to-pdf/">HEIC ke PDF</a> untuk menggabungkan beberapa foto iPhone jadi satu dokumen PDF, misalnya foto halaman KK, ijazah atau formulir.',
            ],
          },
        ],
        faq: [
          privacyFaqId,
          {
            q: 'Apakah kualitas fotonya turun?',
            a: 'Dengan “Kualitas terbaik”, hasil JPG terlihat sama dengan aslinya. Ukuran maksimal yang lebih kecil sedikit menurunkan kualitas; 500 KB masih tajam untuk kebanyakan keperluan, 200 KB cukup untuk pas foto dan foto profil.',
          },
          {
            q: 'Kenapa foto pertama butuh beberapa detik?',
            a: 'Kebanyakan browser belum bisa membaca HEIC sendiri, jadi pdf1mb memuat pengubah HEIC saat pertama kali dipakai. Setelah itu tersimpan di browser dan tetap jalan meski offline. Safari di iPhone dan Mac bisa membaca HEIC langsung.',
          },
          {
            q: 'Bisakah iPhone langsung memotret dalam JPG?',
            a: 'Bisa. Buka Pengaturan → Kamera → Format, lalu pilih “Paling Kompatibel”. Foto baru akan tersimpan sebagai JPG. Foto lama tetap HEIC, jadi ubah di sini.',
          },
          freeFaqId,
        ],
      },
    },
  },
  {
    slug: 'webp-to-jpg',
    icon: 'convertImage',
    text: {
      en: {
        name: 'WebP to JPG',
        short: 'Turn WebP images from websites into JPG that every app accepts.',
        title: 'WebP to JPG Converter — Free, Batch, No Upload | pdf1mb',
        description:
          'Convert WebP images to JPG in your browser. Batch convert, download as ZIP, and shrink each image under 1MB, 500KB or 200KB. Free, no upload, works on your phone.',
        h1: 'Convert WebP *to JPG*',
        intro:
          'Turn WebP pictures saved from websites into JPG that every app and form accepts.',
        steps: [
          'Choose one or more WebP images.',
          'Pick “Best quality” or a maximum size such as 200 KB.',
          'Tap “Convert to JPG” and download each image, or all of them as a ZIP.',
        ],
        about: [
          {
            h: 'Why convert WebP to JPG?',
            p: [
              'Many websites now serve pictures as <strong>WebP</strong> because the files are small. When you save such a picture, you often cannot upload it to a form, open it in an older photo editor or print it, because those only accept <strong>JPG</strong> or PNG. Converting to JPG fixes the “file type not supported” error.',
              'JPG has no transparency, so transparent areas, for example around a logo or a sticker, become white instead of black.',
            ],
          },
          {
            h: 'Fit an upload limit',
            p: [
              'Pick a maximum size such as 500 KB or 200 KB and pdf1mb lowers the JPG quality, and the resolution only if needed, until each image fits. For more control, such as resizing in pixels or centimetres, use <a href="../compress-image/">Compress image</a>.',
            ],
          },
          {
            h: 'Need a PDF instead?',
            p: [
              'Put several images into one document with <a href="../jpg-to-pdf/">JPG to PDF</a>. It reads WebP files too.',
            ],
          },
        ],
        faq: [
          privacyFaqEn,
          {
            q: 'Will the image lose quality?',
            a: 'With “Best quality” the JPG looks the same as the WebP. A smaller maximum size lowers quality a little; 500 KB is still sharp for most uses.',
          },
          {
            q: 'What happens to transparent backgrounds?',
            a: 'JPG cannot store transparency, so transparent areas become white. If you need to keep transparency, save the image as PNG with <a href="../compress-image/">Compress image</a>.',
          },
          {
            q: 'Does it work with animated WebP?',
            a: 'An animated WebP becomes a still JPG of its first frame, because JPG cannot hold animation.',
          },
          {
            q: 'Can I convert other images too?',
            a: 'Yes. PNG, AVIF, GIF and iPhone HEIC pictures are also turned into JPG here.',
          },
          freeFaqEn,
        ],
      },
      id: {
        name: 'WebP ke JPG',
        short: 'Ubah gambar WebP dari internet jadi JPG yang diterima semua aplikasi.',
        title: 'Ubah WebP ke JPG — Gratis, Banyak Sekaligus, Tanpa Upload | pdf1mb',
        description:
          'Ubah gambar WebP ke JPG langsung di browser. Bisa banyak sekaligus, unduh ZIP, dan kecilkan tiap gambar di bawah 1MB, 500KB atau 200KB. Gratis, tanpa upload, bisa dari HP.',
        h1: 'Ubah WebP *ke JPG*',
        intro:
          'Ubah gambar WebP yang disimpan dari internet jadi JPG yang diterima semua aplikasi dan formulir.',
        steps: [
          'Pilih satu atau beberapa gambar WebP.',
          'Pilih “Kualitas terbaik” atau ukuran maksimal, misalnya 200 KB.',
          'Ketuk “Ubah ke JPG” lalu unduh tiap gambar, atau semuanya sekaligus dalam ZIP.',
        ],
        about: [
          {
            h: 'Kenapa WebP perlu diubah ke JPG?',
            p: [
              'Banyak situs sekarang menyajikan gambar dalam format <strong>WebP</strong> karena ukurannya kecil. Saat gambar itu disimpan, sering kali tidak bisa diunggah ke formulir, dibuka di aplikasi edit foto lama, atau dicetak, karena hanya menerima <strong>JPG</strong> atau PNG. Mengubahnya ke JPG mengatasi pesan “format file tidak didukung”.',
              'JPG tidak mendukung transparansi, jadi bagian transparan, misalnya di sekitar logo atau stiker, berubah jadi putih, bukan hitam.',
            ],
          },
          {
            h: 'Pas untuk batas ukuran upload',
            p: [
              'Pilih ukuran maksimal seperti 500 KB atau 200 KB, lalu pdf1mb menurunkan kualitas JPG (dan resolusinya bila perlu) sampai setiap gambar pas. Untuk pengaturan lebih lengkap, misalnya ubah ukuran dalam piksel atau sentimeter, pakai <a href="../compress-image/">Kompres gambar</a>.',
            ],
          },
          {
            h: 'Butuh PDF?',
            p: [
              'Gabungkan beberapa gambar jadi satu dokumen dengan <a href="../jpg-to-pdf/">JPG ke PDF</a>. Alat itu juga bisa membaca file WebP.',
            ],
          },
        ],
        faq: [
          privacyFaqId,
          {
            q: 'Apakah kualitas gambarnya turun?',
            a: 'Dengan “Kualitas terbaik”, hasil JPG terlihat sama dengan WebP aslinya. Ukuran maksimal yang lebih kecil sedikit menurunkan kualitas; 500 KB masih tajam untuk kebanyakan keperluan.',
          },
          {
            q: 'Bagaimana dengan latar transparan?',
            a: 'JPG tidak bisa menyimpan transparansi, jadi bagian transparan berubah jadi putih. Kalau transparansinya perlu dipertahankan, simpan sebagai PNG lewat <a href="../compress-image/">Kompres gambar</a>.',
          },
          {
            q: 'Bisa untuk WebP bergerak (animasi)?',
            a: 'WebP bergerak diubah jadi JPG diam dari bingkai pertamanya, karena JPG tidak bisa menyimpan animasi.',
          },
          {
            q: 'Bisa untuk gambar lain?',
            a: 'Bisa. Gambar PNG, AVIF, GIF dan HEIC dari iPhone juga bisa diubah ke JPG di sini.',
          },
          freeFaqId,
        ],
      },
    },
  },
  {
    slug: 'heic-to-pdf',
    icon: 'doc',
    text: {
      en: {
        name: 'HEIC to PDF',
        short: 'Put iPhone photos into one PDF.',
        title: 'HEIC to PDF Converter — iPhone Photos to PDF Free | pdf1mb',
        description:
          'Convert HEIC photos from iPhone into one PDF. Choose A4 or Letter, order the pages and download. Free, private, nothing is uploaded.',
        h1: 'Convert HEIC *to PDF*',
        intro:
          'Put iPhone photos of a document into one neat PDF.',
        steps: [
          'Choose your HEIC photos.',
          'Put them in order and pick a page size and margin.',
          'Tap “Create PDF” and download it.',
        ],
        about: [
          {
            h: 'From iPhone photo to PDF document',
            p: [
              'Each photo becomes one page, centred on an <strong>A4</strong> or <strong>Letter</strong> page, or a page the same size as the photo. Rotation from the camera is applied automatically. You can mix HEIC with JPG and PNG.',
              'If the PDF is too large for the website, shrink it with <a href="../compress-pdf/">Compress PDF</a>. To get separate JPG files instead, use <a href="../heic-to-jpg/">HEIC to JPG</a>.',
            ],
          },
        ],
        faq: [
          privacyFaqEn,
          {
            q: 'Why does the first photo take a few seconds?',
            a: 'Most browsers cannot read HEIC on their own, so pdf1mb loads a HEIC decoder the first time you use it. After that it is saved in your browser and works offline.',
          },
          {
            q: 'How do I find the HEIC files on Windows or Android?',
            a: 'HEIC photos usually arrive by AirDrop, cable, Google Drive or as email attachments. Save them to your device, then choose them here.',
          },
          freeFaqEn,
        ],
      },
      id: {
        name: 'HEIC ke PDF',
        short: 'Jadikan foto iPhone satu file PDF.',
        title: 'Ubah HEIC ke PDF — Foto iPhone Jadi PDF Gratis | pdf1mb',
        description:
          'Ubah foto HEIC dari iPhone menjadi satu PDF. Pilih A4 atau Letter, atur urutan halaman, lalu unduh. Gratis, aman, tanpa upload.',
        h1: 'Ubah HEIC *ke PDF*',
        intro:
          'Satukan foto dokumen dari iPhone jadi satu PDF yang rapi.',
        steps: [
          'Pilih foto-foto HEIC.',
          'Atur urutannya, lalu pilih ukuran halaman dan margin.',
          'Ketuk “Buat PDF” dan unduh hasilnya.',
        ],
        about: [
          {
            h: 'Dari foto iPhone jadi dokumen PDF',
            p: [
              'Setiap foto jadi satu halaman, di tengah halaman <strong>A4</strong> atau <strong>Letter</strong>, atau seukuran fotonya. Arah foto dari kamera otomatis dibetulkan. Bisa dicampur dengan JPG dan PNG.',
              'Kalau PDF terlalu besar untuk situs tujuan, kecilkan dengan <a href="../compress-pdf/">Kompres PDF</a>. Kalau butuh file JPG terpisah, pakai <a href="../heic-to-jpg/">HEIC ke JPG</a>.',
            ],
          },
        ],
        faq: [
          privacyFaqId,
          {
            q: 'Kenapa foto pertama butuh beberapa detik?',
            a: 'Kebanyakan browser belum bisa membaca HEIC sendiri, jadi pdf1mb memuat pengubah HEIC saat pertama kali dipakai. Setelah itu tersimpan di browser dan tetap jalan meski offline.',
          },
          {
            q: 'Di mana file HEIC di laptop atau HP Android?',
            a: 'Foto HEIC biasanya datang lewat AirDrop, kabel data, Google Drive atau lampiran email. Simpan dulu ke perangkatmu, lalu pilih di sini.',
          },
          freeFaqId,
        ],
      },
    },
  },
  {
    slug: 'rotate-pdf',
    icon: 'rotate',
    text: {
      en: {
        name: 'Rotate PDF',
        short: 'Fix sideways or upside-down pages.',
        title: 'Rotate PDF Pages Online — Free | pdf1mb',
        description:
          'Rotate one page or all pages of a PDF and save it permanently. Free, private and works in your browser.',
        h1: 'Rotate *PDF pages*',
        intro:
          'Fix sideways or upside-down pages and save the PDF.',
        steps: [
          'Choose a PDF file.',
          'Tap a page to rotate it, or rotate all pages at once.',
          'Tap “Save PDF” to download the fixed file.',
        ],
        about: [
          {
            h: 'Rotation without quality loss',
            p: [
              'pdf1mb changes the page orientation setting inside the PDF. Nothing is re-compressed, so text and images stay exactly as they were.',
            ],
          },
        ],
        faq: [
          privacyFaqEn,
          {
            q: 'Is the rotation permanent?',
            a: 'Yes. The downloaded PDF opens with the new orientation in every PDF reader.',
          },
          freeFaqEn,
        ],
      },
      id: {
        name: 'Putar PDF',
        short: 'Perbaiki halaman yang miring atau terbalik.',
        title: 'Putar Halaman PDF Online — Gratis | pdf1mb',
        description:
          'Putar satu atau semua halaman PDF dan simpan permanen. Gratis, aman, dan langsung di browser.',
        h1: 'Putar *halaman PDF*',
        intro:
          'Betulkan halaman yang miring atau terbalik, lalu simpan PDF-nya.',
        steps: [
          'Pilih satu file PDF.',
          'Ketuk halaman untuk memutarnya, atau putar semua sekaligus.',
          'Ketuk “Simpan PDF” untuk mengunduh hasilnya.',
        ],
        about: [
          {
            h: 'Diputar tanpa menurunkan kualitas',
            p: [
              'pdf1mb hanya mengubah pengaturan orientasi halaman di dalam PDF. Tidak ada yang dikompres ulang, jadi teks dan gambar tetap sama persis.',
            ],
          },
        ],
        faq: [
          privacyFaqId,
          {
            q: 'Apakah putarannya permanen?',
            a: 'Ya. PDF yang diunduh akan terbuka dengan orientasi baru di semua aplikasi pembaca PDF.',
          },
          freeFaqId,
        ],
      },
    },
  },
  {
    slug: 'delete-pdf-pages',
    icon: 'trash',
    text: {
      en: {
        name: 'Delete PDF pages',
        short: 'Remove pages you do not need from a PDF.',
        title: 'Delete Pages from PDF — Free & Private | pdf1mb',
        description:
          'Remove blank or unwanted pages from a PDF. See every page, tap to delete, and save. Free, no upload.',
        h1: 'Delete pages *from a PDF*',
        intro:
          'Remove blank or unwanted pages and save a clean PDF.',
        steps: [
          'Choose a PDF file.',
          'Tap the pages you want to delete.',
          'Tap “Delete pages and save” to download the new PDF.',
        ],
        about: [
          {
            h: 'Clean up before you send',
            p: [
              'Sending only the pages that matter keeps documents short and protects private information. The remaining pages are copied without any quality loss.',
            ],
          },
        ],
        faq: [
          privacyFaqEn,
          {
            q: 'Can I undo a deletion?',
            a: 'Your original file is never changed. Tap a marked page again to unmark it before saving, or simply start again with the original.',
          },
          freeFaqEn,
        ],
      },
      id: {
        name: 'Hapus halaman PDF',
        short: 'Buang halaman yang tidak dibutuhkan dari PDF.',
        title: 'Hapus Halaman PDF — Gratis & Aman | pdf1mb',
        description:
          'Hapus halaman kosong atau yang tidak diperlukan dari PDF. Lihat semua halaman, ketuk untuk menghapus, lalu simpan. Gratis, tanpa upload.',
        h1: 'Hapus halaman *dari PDF*',
        intro:
          'Buang halaman kosong atau yang tidak perlu, lalu simpan PDF-nya.',
        steps: [
          'Pilih satu file PDF.',
          'Ketuk halaman yang ingin dihapus.',
          'Ketuk “Hapus halaman dan simpan” untuk mengunduh PDF baru.',
        ],
        about: [
          {
            h: 'Rapikan sebelum dikirim',
            p: [
              'Mengirim hanya halaman yang penting membuat dokumen lebih ringkas dan melindungi informasi pribadi. Halaman yang tersisa disalin tanpa penurunan kualitas.',
            ],
          },
        ],
        faq: [
          privacyFaqId,
          {
            q: 'Bisa membatalkan penghapusan?',
            a: 'File aslimu tidak pernah diubah. Ketuk lagi halaman yang ditandai untuk membatalkan sebelum menyimpan, atau mulai ulang dengan file asli.',
          },
          freeFaqId,
        ],
      },
    },
  },
];

export const toolBySlug = (slug: string) => TOOLS.find((t) => t.slug === slug)!;
