import { useState } from 'react';

const faqs = [
  {
    id: 'cocok-bisnis',
    question: 'Apakah ini cocok untuk bisnis saya?',
    answer:
      'Kami fokus pada kontraktor dan interior designer, tetapi bisnis jasa lain yang mengandalkan portofolio juga cocok.',
  },
  {
    id: 'lama-pengerjaan',
    question: 'Berapa lama pengerjaan website?',
    answer:
      'Rata-rata 3–7 hari kerja untuk landing page setelah materi lengkap, dan 7–21 hari kerja untuk website multi-halaman atau fitur khusus.',
  },
  {
    id: 'revisi',
    question: 'Apakah saya bisa minta revisi?',
    answer:
      'Bisa. Kuota revisi mengikuti paket yang dipilih (2x hingga 5x revisi) selama masih dalam ruang lingkup desain dan fitur yang disepakati.',
  },
  {
    id: 'persiapan',
    question: 'Apa yang perlu saya siapkan?',
    answer:
      'Cukup ringkasan layanan, foto/portofolio proyek terbaik, logo (jika ada), dan nomor WhatsApp tujuan konsultasi.',
  },
  {
    id: 'mobile',
    question: 'Apakah tampil baik di HP?',
    answer:
      'Ya, setiap halaman dirancang mobile-first agar nyaman dibaca, cepat dimuat, dan mudah menekan tombol CTA di layar ponsel.',
  },
  {
    id: 'pembayaran',
    question: 'Bagaimana sistem pembayarannya?',
    answer:
      'DP 50% di awal untuk memulai pengerjaan, dan pelunasan 50% setelah hasil review disetujui dan siap dipublikasikan.',
  },
];

export default function Faq() {
  const [openId, setOpenId] = useState(faqs[0].id);

  const toggleFaq = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      data-navbar-theme="light"
      className="bg-cream text-charcoal py-20 md:py-28 border-t border-charcoal/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Bagian Atas: FAQ (Kiri) & Siapa Yang Menangani (Kanan) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Kolom Kiri: Header + Accordion */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 shrink-0 bg-[#BCE0E8] border border-charcoal/40"
              />
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-charcoal/60">
                FAQ
              </p>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-[-0.03em] leading-[1.12] text-charcoal max-w-xl mb-10">
              Hal yang perlu Anda ketahui sebelum memulai.
            </h2>

            <div className="border-t border-charcoal/15">
              {faqs.map((item) => {
                const isOpen = openId === item.id;

                return (
                  <div key={item.id} className="border-b border-charcoal/15">
                    <button
                      type="button"
                      onClick={() => toggleFaq(item.id)}
                      aria-expanded={isOpen}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left group"
                    >
                      <span className="text-sm sm:text-base font-medium tracking-[-0.01em] text-charcoal group-hover:text-charcoal/80 transition-colors">
                        {item.question}
                      </span>

                      <span
                        aria-hidden="true"
                        className="text-lg font-mono text-charcoal/70 shrink-0 leading-none"
                      >
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>

                    <div
                      className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                        isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="pb-5 pr-8 text-xs sm:text-sm leading-relaxed text-charcoal/70">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Kolom Kanan: Siapa Yang Menangani */}
          <aside className="lg:col-span-5 lg:pl-6">
            <div className="inline-flex items-center gap-2.5 mb-5">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 shrink-0 bg-[#BCE0E8] border border-charcoal/40"
              />
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-charcoal/60">
                Siapa Yang Menangani
              </p>
            </div>

            <blockquote className="text-lg sm:text-xl leading-[1.55] tracking-[-0.015em] text-charcoal/85">
              “Saya bekerja langsung dengan Anda karena percaya hasil terbaik
              lahir dari komunikasi yang dekat. Tanpa perantara, dan Anda selalu
              tahu progresnya.”
            </blockquote>

            <div className="mt-7 flex items-center gap-4">
              <div className="h-12 w-12 shrink-0 rounded-full bg-[#EAE6DC] border border-charcoal/10 overflow-hidden flex items-center justify-center">
                {/* Ganti dengan <img src="/pandu-profile.jpg" alt="Pandu Alghani" className="h-full w-full object-cover" /> jika foto siap */}
                <span className="text-xs font-semibold text-charcoal/65">
                  PA
                </span>
              </div>

              <div className="leading-tight">
                <p className="text-sm sm:text-base font-medium text-charcoal">
                  Pandu Alghani
                </p>
                <p className="mt-1 text-[10px] font-mono uppercase tracking-[0.2em] text-charcoal/55">
                  FOUNDER · WEB DEVELOPER
                </p>
              </div>
            </div>
          </aside>
        </div>

        {/* Bagian Bawah: Testimoni Klien / Pertanyaan Penutup */}
        <div className="mt-16 md:mt-20 pt-12 md:pt-14 border-t border-border-default max-w-4xl">
          <blockquote className="text-2xl sm:text-3xl lg:text-[34px] font-medium tracking-tight leading-[1.3] text-charcoal">
            “Portofolio proyek kami akhirnya tampil layak. Pengunjung betah
            melihat galeri, dan makin banyak yang langsung meminta penawaran
            lewat WhatsApp.”
          </blockquote>

          <div className="mt-7 flex items-center gap-3.5">
            <div className="h-9 w-9 shrink-0 rounded-sm bg-charcoal text-cream flex items-center justify-center text-xs font-medium">
              L
            </div>

            <div className="leading-tight">
              <p className="text-xs sm:text-sm font-medium text-charcoal">
                Nama Klien, Pemilik Studio
              </p>
              <p className="mt-0.5 text-[10px] font-mono uppercase tracking-[0.18em] text-charcoal/55">
                INTERIOR DESIGNER · JAKARTA
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}