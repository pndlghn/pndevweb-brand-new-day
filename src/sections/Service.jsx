import { useState } from 'react';

const services = [
  {
    id: 'landing-page',
    title: 'Landing Page Konversi',
    summary:
      'Halaman fokus penawaran tunggal yang dirancang untuk traffic iklan (seperti Meta Ads) agar alur baca, bukti sosial, dan tombol CTA bekerja maksimal.',
    deliverables: ['Copywriting wireframe', 'Responsif mobile-first', 'Tracking & CTA WhatsApp'],
    previewLabel: 'Preview: Landing Page & Funnel',
    panelClass: 'bg-[#3C4148] text-text-on-dark',
  },
  {
    id: 'company-profile',
    title: 'Company Profile Bisnis',
    summary:
      'Presentasi profil usaha, kredibilitas, dan layanan inti yang rapi untuk memperkuat kepercayaan klien B2B, kontraktor, maupun interior studio.',
    deliverables: ['Struktur multi-section', 'SEO on-page dasar', 'Integrasi domain & email'],
    previewLabel: 'Preview: Company Profile',
    panelClass: 'bg-[#CFE7EE] text-charcoal',
  },
  {
    id: 'catalog-funnel',
    title: 'Katalog & Integrasi Marketplace',
    summary:
      'Menghubungkan etalase produk atau halaman promosi dengan kanal penjualan utama agar pengunjung mudah diarahkan ke checkout yang tepat.',
    deliverables: ['Grid produk terstruktur', 'Optimasi gambar cepat', 'Tautan kanal langsung'],
    previewLabel: 'Preview: Katalog Produk',
    panelClass: 'bg-[#D9D4C8] text-charcoal',
  },
  {
    id: 'custom-ui',
    title: 'Komponen UI & Redesign',
    summary:
      'Perombakan tampilan website lama menjadi lebih modern, konsisten secara tipografi, dan ringan dipelihara menggunakan React serta Tailwind CSS.',
    deliverables: ['Audit visual & layout', 'Sistem komponen reusable', 'Transisi & interaksi halus'],
    previewLabel: 'Preview: Design System',
    panelClass: 'bg-[#22252A] text-text-on-dark',
  },
  {
    id: 'maintenance',
    title: 'Perawatan & Optimasi',
    summary:
      'Pembaruan konten berkala, pengecekan performa, dan penyesuaian bagian halaman seiring berkembangnya kampanye maupun lini produk Anda.',
    deliverables: ['Update section cepat', 'Cek kompatibilitas browser', 'Dukungan teknis prioritas'],
    previewLabel: 'Preview: Maintenance',
    panelClass: 'bg-[#9DCEDB] text-charcoal',
  },
];

export default function Services() {
  const [activeId, setActiveId] = useState(services[0].id);
  const activeService =
    services.find((service) => service.id === activeId) || services[0];

  return (
    <section
      id="layanan"
      data-navbar-theme="light"
      className="bg-cream text-charcoal py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header Section */}
        <div className="mb-12 md:mb-14 space-y-4">
          <div className="inline-flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 shrink-0 bg-[#BCE0E8] border border-charcoal/30"
            />
            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-charcoal/60">
              Layanan
            </p>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-[-0.03em] leading-[1.12] text-charcoal max-w-2xl">
            Solusi yang bisa disesuaikan dengan tahap bisnis Anda.
          </h2>
        </div>

        {/* Konten 2 Kolom: Accordion Kiri & Preview Kanan */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Kolom Kiri: Daftar Accordion */}
          <div className="lg:col-span-7 border-t border-border-default">
            {services.map((service, index) => {
              const isOpen = service.id === activeId;

              return (
                <div
                  key={service.id}
                  className="border-b border-border-default"
                >
                  <button
                    type="button"
                    onClick={() => setActiveId(service.id)}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left group"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="text-xs font-mono text-charcoal/45">
                        0{index + 1}
                      </span>
                      <span
                        className={`text-lg sm:text-xl font-medium tracking-[-0.02em] transition-colors ${
                          isOpen
                            ? 'text-charcoal'
                            : 'text-charcoal/75 group-hover:text-charcoal'
                        }`}
                      >
                        {service.title}
                      </span>
                    </div>

                    <span
                      className={`text-lg font-mono text-charcoal/60 transition-transform duration-200 ${
                        isOpen ? 'rotate-45 text-charcoal' : ''
                      }`}
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="pb-6 pl-8 sm:pl-10 pr-2 space-y-4">
                        <p className="text-sm leading-relaxed text-charcoal/75">
                          {service.summary}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {service.deliverables.map((item) => (
                            <span
                              key={item}
                              className="text-[11px] font-mono px-2.5 py-1 rounded-sm bg-charcoal/5 text-charcoal/80"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Kolom Kanan: Panel Pratinjau Visual */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div
              className={`${activeService.panelClass} aspect-4/3 w-full p-6 sm:p-8 flex flex-col justify-between transition-colors duration-300`}
            >
              <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.16em] opacity-75">
                <span>{activeService.previewLabel}</span>
                <span>PND</span>
              </div>

              <div className="space-y-2">
                <p className="text-xl sm:text-2xl font-medium tracking-[-0.02em]">
                  {activeService.title}
                </p>
                <p className="text-xs sm:text-sm opacity-80 leading-relaxed">
                  {activeService.summary}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}