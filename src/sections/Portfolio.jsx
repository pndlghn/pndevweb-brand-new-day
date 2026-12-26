const projects = [
    {
      id: 1,
      category: 'Landing Page · Kontraktor',
      title: 'Karya Ruang Interior',
      description:
        'Landing page berfokus konversi untuk jasa desain interior dan renovasi rumah, lengkap dengan galeri proyek dan alur konsultasi langsung ke WhatsApp.',
      imageLabel: 'Landing Page Preview',
      panelClass: 'bg-[#3C4148] text-text-on-dark',
      href: '#kontak',
    },
    {
      id: 2,
      category: 'Company Profile · Katalog',
      title: 'Dodol Picnic Garut',
      description:
        'Website profil bisnis dan katalog produk yang ringan, responsif di mobile, serta dirancang agar calon klien lebih cepat memahami kualitas layanan.',
      imageLabel: 'Web Profile Preview',
      panelClass: 'bg-[#CFE7EE] text-charcoal',
      href: 'https://picnicdodolgarut.id',
    },
  ];
  
  export default function Portfolio() {
    return (
      <section
        id="karya"
        data-navbar-theme="light"
        className="bg-cream text-charcoal py-20 md:py-28 "
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          {/* Header Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-14 md:mb-16">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 shrink-0 bg-[#BCE0E8] border border-charcoal/30"
                />
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-charcoal/60">
                  Karya Pilihan
                </p>
              </div>
  
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-[-0.03em] leading-[1.12] text-charcoal">
                Dilihat sesuai karya yang sudah Anda bangun.
              </h2>
            </div>
  
            <div className="lg:col-span-5 lg:pb-1">
              <p className="text-sm sm:text-[15px] leading-relaxed text-charcoal/70 max-w-md lg:ml-auto">
                Setiap proyek dirancang mengikuti kebutuhan bisnis, karakter brand,
                dan alur yang memudahkan pengunjung berubah menjadi klien.
              </p>
            </div>
          </div>
  
          {/* Daftar Proyek */}
          <div className="space-y-12 md:space-y-16">
            {projects.map((project) => (
              <article
                key={project.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center pb-12 md:pb-16 border-b border-border-default last:border-b-0 last:pb-0"
              >
                {/* Panel Visual / Mockup Kiri */}
                <div className="lg:col-span-7">
                  <div
                    className={`${project.panelClass} relative aspect-16/10 w-full overflow-hidden p-5 sm:p-6 flex flex-col justify-end group`}
                  >
                    {/* Ganti dengan <img> jika screenshot proyek sudah siap */}
                    {/* <img
                      src={`/project-${project.id}.jpg`}
                      alt={project.title}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    /> */}
                    <span className="relative z-10 text-xs font-mono tracking-wide opacity-80">
                      {project.imageLabel}
                    </span>
                  </div>
                </div>
  
                {/* Detail Proyek Kanan */}
                <div className="lg:col-span-5 flex flex-col items-start space-y-4">
                  <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-charcoal/55">
                    {project.category}
                  </p>
  
                  <h3 className="text-2xl sm:text-[26px] font-medium tracking-[-0.02em] text-charcoal">
                    {project.title}
                  </h3>
  
                  <p className="text-sm sm:text-[15px] leading-relaxed text-charcoal/70">
                    {project.description}
                  </p>
  
                  <a
                    href={project.href}
                    className="pt-2 inline-flex items-center gap-2 text-xs font-medium text-charcoal border-b border-charcoal/40 hover:border-charcoal pb-0.5 transition-colors group"
                  >
                    <span>Lihat detail</span>
                    <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      ↗
                    </span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }