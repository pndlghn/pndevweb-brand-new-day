import CtaButton from "../components/CTAButton";

export default function About() {
  return (
    <section
      id="tentang"
      data-navbar-theme="dark"
      className="bg-secondary text-text-on-dark py-20 md:py-28 border-t border-cream/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Kolom Kiri: Label + Deskripsi Utama */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 shrink-0 bg-[#BCE0E8] border border-cream/70"
              />
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-cream/55">
                Tentang pndeveloper
              </p>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-medium tracking-tight leading-[1.2] text-cream max-w-2xl">
            Bisnis Anda sudah tumbuh dan punya reputasi, tetapi website Anda masih menampilkan versi lama dari cerita itu. <span className='text-text-on-dark-muted'>Selama celah itu ada, pasar hanya menilai apa yang bisa mereka lihat.</span>
            </h2>
          </div>

          {/* Kolom Kanan: Metrik 2+ & Kredensial */}
          <div className="lg:col-span-5 lg:pl-8 flex flex-col items-start">
            <div className="text-6xl sm:text-7xl font-medium tracking-[-0.04em] leading-none text-cream">
              3+
            </div>
            <p className="mt-3 text-sm text-text-on-dark-muted">
              <span className='font-bold text-lg text-text-on-dark'>Tahun pengalaman </span>
              <br /><br />
              membangun landing page, web profil, dan sistem
              digital untuk berbagai kebutuhan usaha.
            </p>

            <div className="w-full border-t border-text-on-dark-muted my-6" />

            {/* Blok Profil setelah Line */}
            <div className="flex items-center gap-4 mb-8">
              <div className="h-12 w-12 shrink-0 rounded-full border border-cream/25 bg-[#2C3036] overflow-hidden flex items-center justify-center">
                {/* Ganti dengan <img src="/pandu-profile.jpg" alt="Pandu Alghani" className="h-full w-full object-cover" /> jika foto sudah siap */}
                <span className="text-xs font-semibold text-cream/75">PA</span>
              </div>

              <div className="leading-tight">
                <p className="text-base font-medium text-cream">
                  Pandu Alghani
                </p>
                <p className="mt-1 text-[11px] font-mono uppercase tracking-[0.18em] text-cream/55">
                  FOUNDER · WEB DEVELOPER
                </p>
              </div>
            </div>

            <div className="space-y-1.5 text-xs sm:text-sm">
              <p className="font-medium text-cream">
                Fokus Konversi &amp; Kecepatan
              </p>
              <p className="text-text-on-dark-muted leading-relaxed">
                Arsitektur komponen bersih dengan React &amp; Tailwind CSS,
                responsif di semua layar, serta mudah dikembangkan.
              </p>
            </div>

            <div className="mt-7">
              <CtaButton
                label="Konsultasi Gratis"
                href="#kontak"
                className="bg-charcoal text-text-on-dark border-border-default hover:border-cream"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}