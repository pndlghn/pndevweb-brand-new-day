import CtaButton from '../components/CTAButton';
import FloatingWa from '../components/FloatingWa';

const highlights = [
  'Desain Responsif',
  'Optimasi Performa',
  'SEO Dasar Siap',
  'Integrasi WhatsApp',
  'Support & Revisi',
  'Garansi Maintenance',
];

const heroPanels = [
  {
    id: 1,
    label: 'Landing Page',
    bgClass: 'bg-[#3C4148]',
    textClass: 'text-cream',
  },
  {
    id: 2,
    label: 'Company Profile',
    bgClass: 'bg-[#9DCEDB]',
    textClass: 'text-charcoal',
  },
  {
    id: 3,
    label: 'Web Katalog',
    bgClass: 'bg-[#D9D4C8]',
    textClass: 'text-charcoal',
  },
  {
    id: 4,
    label: 'Custom Web App',
    bgClass: 'bg-[#22252A]',
    textClass: 'text-cream',
  },
];

export default function Hero() {
  return (
    <section 
    id='Hero'
    data-navbar-theme="light"
    className="relative bg-cream pt-12 md:pt-20 overflow-hidden">
      {/* Bagian Atas: Headline & Deskripsi */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Kolom Kiri: Headline */}
          <div className="lg:col-span-7">
            <h1 className="text-5xl sm:text-5xl lg:text-[72px] font-medium tracking-[-0.03em] leading-[1.08] text-charcoal">
              Bangun kepercayaan
              <br />
              klien <span className='text-text-secondary'>dari kesan pertama.</span>
            </h1>
          </div>

          {/* Kolom Kanan: Deskripsi + CTA */}
          <div className="lg:col-span-5 lg:pt-2 flex flex-col items-start gap-6">
            <p className="text-sm sm:text-[15px] leading-relaxed text-charcoal/70 max-w-md">
            Kami membantu kontraktor dan interior designer yang sudah mapan mengubah cara mereka tampil, lewat website yang jelas, cepat, dan mengundang calon klien menghubungi.
            </p>
            <CtaButton label="Konsultasi Gratis" href="https://wa.me/6285111331955?text=Halo%20pndeveloper%20saya%20tau%20no%20ini%20dari%20website%2C%20Saya%20ingin%20mengajukan%20konsultasi%20gratis%21" />
          </div>
        </div>

        {/* Baris Tengah: Trust Strip / Daftar Poin */}
        <div className="mt-12 mb-2 md:mt-16 pb-6 overflow-hidden">
          <div className="flex w-max animate-marquee-right">
            {[0, 1].map((dupIndex) => (
              <div
                key={dupIndex}
                aria-hidden={dupIndex === 1}
                className="flex shrink-0 items-center gap-x-12 sm:gap-x-20 lg:gap-x-28 pr-12 sm:pr-20 lg:pr-28 text-xs sm:text-sm font-medium tracking-[-0.01em] text-charcoal/85"
              >
                {highlights.map((item) => (
                  <span
                    key={`${dupIndex}-${item}`}
                    className="whitespace-nowrap"
                  >
                    {item}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bagian Bawah: 4 Panel Visual Full-Width */}
      <div className="w-full grid grid-cols-2 lg:grid-cols-4">
        {heroPanels.map((panel) => (
          <div
            key={panel.id}
            className={`${panel.bgClass} ${panel.textClass} relative aspect-4/3 sm:aspect-square lg:aspect-[4/4.2] p-4 sm:p-6 flex flex-col justify-end group overflow-hidden`}
          >
            {/* Tempat gambar mockup/portofolio nanti jika sudah siap */}
            {/* <img src="/mockup-1.jpg" alt={panel.label} className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500" /> */}

            <span className="relative z-10 text-xs sm:text-[13px] font-medium text-text-on-dark opacity-85">
              {panel.label}
            </span>
          </div>
        ))}
      </div>

      {/* Tombol WhatsApp Mengambang */}
      <FloatingWa />
      
    </section>
  );
}