const steps = [
    {
      number: '01',
      title: 'Diskusi & Pemetaan Kebutuhan',
      description:
        'Kami membedah target audiens, penawaran utama, serta alur konversi (seperti WhatsApp atau marketplace) agar struktur halaman tepat sasaran.',
    },
    {
      number: '02',
      title: 'Desain UI & Pengembangan',
      description:
        'Layout disusun dengan hierarki yang jelas, komponen Tailwind yang rapi, serta optimasi kecepatan dan tampilan responsif di mobile maupun desktop.',
    },
    {
      number: '03',
      title: 'Review, Revisi & Peluncuran',
      description:
        'Setelah pengecekan menyeluruh, kami bantu finalisasi domain, SEO dasar, dan serah terima aset sehingga website siap dipakai beriklan maupun organik.',
    },
  ];
  
  export default function Process() {
    return (
      <section
        id="proses"
        data-navbar-theme="light"
        className="bg-cream text-charcoal py-20 md:py-28"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          {/* Header Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-14 md:mb-16">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 shrink-0 bg-[#BCE0E8] border border-text-primary"
                />
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-charcoal/60">
                  Alur Kerja
                </p>
              </div>
  
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-[-0.03em] leading-[1.12] text-charcoal">
                Cara kami bekerja bersama Anda.
              </h2>
            </div>
  
            <div className="lg:col-span-5 lg:pb-1">
              <p className="text-sm sm:text-[15px] leading-relaxed text-charcoal/70 max-w-md lg:ml-auto">
                Proses dibuat terukur dari brief awal sampai rilis, sehingga Anda
                selalu tahu progres di setiap tahap.
              </p>
            </div>
          </div>
  
          {/* 3 Kolom Langkah */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-10">
            {steps.map((step) => (
              <div
                key={step.number}
                className="border-t border-border-default pt-6 flex flex-col gap-3"
              >
                <span className="text-lg font-mono tracking-[0.18em] text-charcoal/55">
                  {step.number}
                </span>
                <h3 className="text-lg sm:text-xl font-medium tracking-[-0.02em] text-charcoal">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-charcoal/70">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }