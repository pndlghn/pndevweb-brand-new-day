export default function TestimonialOne() {
    return (
      <section
        id="testimonial-1"
        data-navbar-theme="light"
        className="bg-cream text-charcoal py-20 md:py-28 border-t border-charcoal/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-4xl">
            {/* Kutipan Utama */}
            <blockquote className="text-2xl sm:text-3xl lg:text-[34px] font-medium tracking-tight leading-[1.35] text-charcoal">
              “Website yang dibangun terasa jauh lebih rapi, cepat, dan benar-benar
              mencerminkan kualitas layanan kami. Sejak diluncurkan, calon klien
              lebih mudah memahami penawaran dan langsung menghubungi lewat
              WhatsApp.”
            </blockquote>
  
            {/* Identitas Klien */}
            <div className="mt-8 flex items-center gap-3.5">
              <div className="h-9 w-9 shrink-0 rounded-sm bg-[#BCE0E8] text-charcoal flex items-center justify-center text-xs font-semibold">
                RA
              </div>
  
              <div className="leading-tight">
                <p className="text-sm font-medium text-charcoal">
                  Rizky Adriansyah
                </p>
                <p className="mt-0.5 text-[11px] font-mono uppercase tracking-[0.14em] text-charcoal/55">
                  KONTRAKTOR · GARUT
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }