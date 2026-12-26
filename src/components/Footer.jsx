import { useState } from 'react';

const leftLinks = [
  { label: 'Beranda', href: '#' },
  { label: 'Karya', href: '#karya' },
  { label: 'Layanan', href: '#layanan' },
];

const rightLinks = [
  { label: 'Tentang', href: '#tentang' },
  { label: 'Proses', href: '#proses' },
  { label: 'FAQ', href: '#faq' },
];

function SocialIcon({ name }) {
  if (name === 'instagram') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (name === 'facebook') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.5v3.2h2.8V21h3.2z" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M19 12a7 7 0 1 0-2.5 5.4" />
      <path d="M15.5 12a3.5 3.5 0 1 0-3.5 3.5c2 0 3.5-1.2 3.5-3.2v-1.2" />
      <path d="M12 8.5c2.2 0 4 1.4 4 3.5v2.2c0 1.4 1 2.3 2.2 2.3" />
    </svg>
  );
}

export default function Footer() {
  const [form, setForm] = useState({
    nama: '',
    whatsapp: '',
    bisnis: '',
  });

  const year = new Date().getFullYear();
  const waNumber = '6281234567890'; // Ganti dengan nomor WhatsApp aktif PND Developer
  const directWaHref = `https://wa.me/${waNumber}?text=${encodeURIComponent(
    'Halo Pandu, saya ingin konsultasi pembuatan website untuk bisnis saya.'
  )}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = [
      'Halo Pandu (PND Developer), saya ingin konsultasi:',
      `Nama: ${form.nama || '-'}`,
      `No. WhatsApp: ${form.whatsapp || '-'}`,
      `Jenis Bisnis: ${form.bisnis || '-'}`,
    ].join('\n');

    window.open(
      `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <footer
      id="kontak"
      data-navbar-theme="dark"
      className="bg-secondary text-text-on-dark border-t border-cream/10 pt-20 pb-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10" >
        {/* Bagian Atas: CTA & Form Underline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start pb-20">
          {/* Kolom Kiri */}
          <div className="lg:col-span-6 space-y-5">
            <h2 className="text-4xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.08] text-cream max-w-xl">
              Siap tampil sebagai bisnis yang sudah Anda bangun?
            </h2>

            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-cream/55">
              KONSULTASI 15 MENIT · TANPA KEWAJIBAN · LANGSUNG DENGAN PANDU
            </p>

            {/* Icon Sosial di bawah sub-teks konsultasi */}
            <div className="pt-1 flex items-center gap-2.5">
              <a
                href="https://instagram.com/pndeveloper"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram PND Developer"
                className="flex h-9 w-9 items-center justify-center rounded-sm border border-cream/20 text-cream/80 hover:border-cream hover:text-cream transition-colors"
              >
                <SocialIcon name="instagram" />
              </a>
              <a
                href="https://facebook.com/pndeveloper"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook PND Developer"
                className="flex h-9 w-9 items-center justify-center rounded-sm border border-cream/20 text-cream/80 hover:border-cream hover:text-cream transition-colors"
              >
                <SocialIcon name="facebook" />
              </a>
              <a
                href="https://threads.net/@pndeveloper"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Threads PND Developer"
                className="flex h-9 w-9 items-center justify-center rounded-sm border border-cream/20 text-cream/80 hover:border-cream hover:text-cream transition-colors"
              >
                <SocialIcon name="threads" />
              </a>
            </div>
          </div>

          {/* Kolom Kanan: Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-6 space-y-6">
            <div className="border-b border-cream/20 pb-2 focus-within:border-cream transition-colors">
              <label
                htmlFor="footer-nama"
                className="block text-[10px] font-mono uppercase tracking-[0.2em] text-cream/50"
              >
                NAMA
              </label>
              <input
                id="footer-nama"
                type="text"
                placeholder="Nama Anda"
                value={form.nama}
                onChange={(e) => setForm({ ...form, nama: e.target.value })}
                className="mt-2 w-full bg-transparent text-sm text-cream placeholder:text-cream/45 focus:outline-none"
              />
            </div>

            <div className="border-b border-cream/20 pb-2 focus-within:border-cream transition-colors">
              <label
                htmlFor="footer-wa"
                className="block text-[10px] font-mono uppercase tracking-[0.2em] text-cream/50"
              >
                NOMOR WHATSAPP
              </label>
              <input
                id="footer-wa"
                type="tel"
                placeholder="0812 3456 7890"
                value={form.whatsapp}
                onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                className="mt-2 w-full bg-transparent text-sm text-cream placeholder:text-cream/45 focus:outline-none"
              />
            </div>

            <div className="border-b border-cream/20 pb-2 focus-within:border-cream transition-colors">
              <label
                htmlFor="footer-bisnis"
                className="block text-[10px] font-mono uppercase tracking-[0.2em] text-cream/50"
              >
                JENIS BISNIS
              </label>
              <input
                id="footer-bisnis"
                type="text"
                placeholder="Kontraktor / Interior / Lainnya"
                value={form.bisnis}
                onChange={(e) => setForm({ ...form, bisnis: e.target.value })}
                className="mt-2 w-full bg-transparent text-sm text-cream placeholder:text-cream/45 focus:outline-none"
              />
            </div>

            <div className="pt-1">
              <button
                type="submit"
                className="group inline-flex items-center justify-between gap-4 rounded-sm border border-cream/35 pl-5 pr-1.5 py-1.5 text-sm font-medium text-cream hover:border-cream transition-colors"
              >
                <span>Kirim &amp; Lanjut ke WhatsApp</span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[3px] bg-[#BCE0E8] text-charcoal transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  >
                    <path d="M5 15L15 5" />
                    <path d="M7.5 5H15V12.5" />
                  </svg>
                </span>
              </button>
              <p className="mt-3 text-[11px] text-cream/45">
                Data Anda hanya dipakai untuk menghubungi Anda.
              </p>
            </div>
          </form>
        </div>

        {/* Bagian Tengah: Navigasi & Kontak (Tanpa Tulisan PND Besar) */}
        <div className="border-t border-cream/15 pt-10 pb-14 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-12 gap-8">
          <ul className="col-span-1 lg:col-span-3 space-y-2.5 text-sm">
            {leftLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-cream/75 hover:text-cream transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <ul className="col-span-1 lg:col-span-3 space-y-2.5 text-sm">
            {rightLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-cream/75 hover:text-cream transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="col-span-2 sm:col-span-1 lg:col-span-6 lg:text-right space-y-1.5">
            <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-cream/45">
              HUBUNGI KAMI
            </p>
            <a
              href={directWaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-base sm:text-lg font-medium text-cream hover:text-[#BCE0E8] transition-colors"
            >
              Chat via WhatsApp
            </a>
            <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-cream/45">
              JAWA BARAT, INDONESIA
            </p>
          </div>
        </div>

        {/* Baris Paling Bawah: Copyright */}
        <div className="border-t border-cream/10 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[10px] font-mono uppercase tracking-[0.18em] text-cream/45">
          <p>© {year} PND DEVELOPER · SEMUA HAK DILINDUNGI</p>
          <div className="flex items-center gap-4">
            <a href="#kontak" className="hover:text-cream transition-colors">
              KEBIJAKAN PRIVASI
            </a>
            <span>·</span>
            <a href="#kontak" className="hover:text-cream transition-colors">
              SYARAT
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}