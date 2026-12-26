import { useState } from 'react';
import { pricingContent } from '../data/pricingData';
import CtaButton from '../components/CTAButton'
import { trackButtonClick } from '../utils/metaPixel';

const categories = Object.values(pricingContent);

export default function Pricing() {
  const [activeTab, setActiveTab] = useState(categories[0]?.id || 'landing');
  const current = pricingContent[activeTab] || categories[0];

  const buildWaLink = (pkgLevel, price) => {
    const text = encodeURIComponent(
      `Halo PND Developer, saya tertarik paket ${current.title} - ${pkgLevel} (Rp ${price}).`
    );
    return `https://wa.me/6285111331955?text=${text}`;
  };
  

  return (
    <section
      id="harga"
      data-navbar-theme="dark"
      className="bg-secondary text-text-on-dark py-20 md:py-28 border-t border-cream/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 shrink-0 bg-[#BCE0E8] border border-cream/70"
              />
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-cream/60">
                Paket &amp; Harga
              </p>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-[-0.03em] leading-[1.12] text-cream">
              Pilih paket sesuai target bisnis.
            </h2>
          </div>

          {/* Tab Kategori Layanan */}
          <div className="flex flex-wrap gap-2">
            {categories.map((item) => {
              const active = item.id === current.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-md text-xs font-medium border transition-colors ${
                    active
                      ? 'bg-primary text-text-primary border-cream'
                      : 'bg-transparent text-cream/75 border-cream/20 hover:border-cream/55 hover:text-cream'
                  }`}
                >
                  <span className="w-3.5 h-3.5 flex items-center justify-center [&>svg]:w-3.5 [&>svg]:h-3.5">
                    {item.icon}
                  </span>
                  <span>{item.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Ringkasan Alasan & Benefit Kategori Aktif */}
        <div className="mb-10 p-5 sm:p-6 rounded-lg border border-cream/15 bg-cream/[0.03] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6 space-y-1.5">
            <p className="text-sm font-medium text-[#BCE0E8]">
              {current.reason.title}
            </p>
            <p className="text-xs sm:text-sm text-cream/75 leading-relaxed">
              {current.reason.desc}
            </p>
          </div>
          <div className="lg:col-span-6 flex flex-wrap gap-2 lg:justify-end">
            {current.benefits.map((benefit) => (
              <span
                key={benefit}
                className="text-[11px] font-mono px-2.5 py-1 rounded-sm border border-cream/15 text-cream/80"
              >
                {benefit}
              </span>
            ))}
          </div>
        </div>

        {/* 3 Kartu Paket */}
        <div className="grid grid-cols-1 lg:grid-cols-3 border border-cream/15 bg-[#24282E]">
          {current.packages.map((pkg, idx) => {
            const isPopular = Boolean(pkg.isPopular);

            return (
              <div
                key={pkg.level}
                className={`p-7 sm:p-9 flex flex-col justify-between transition-colors ${
                  idx > 0 ? 'border-t lg:border-t-0 lg:border-l border-cream/15' : ''
                } ${
                  isPopular
                    ? 'bg-[#B4DCE3] text-text-primary'
                    : 'bg-transparent text-cream'
                }`}
              >
                <div>
                  {/* Baris Atas: Level & Badge */}
                  <div className="flex items-center justify-between gap-3 min-h-7">
                    <span
                      className={`text-[11px] font-mono uppercase tracking-[0.2em] ${
                        isPopular ? 'text-charcoal/80' : 'text-cream/60'
                      }`}
                    >
                      {pkg.level}
                    </span>

                    {isPopular && (
                      <span className="px-2.5 py-1 rounded-[3px] bg-secondary text-text-on-dark text-[10px] font-mono uppercase tracking-[0.16em]">
                        PALING DIMINATI
                      </span>
                    )}
                  </div>

                  {/* Harga */}
                  <div className="mt-6 text-3xl sm:text-[42px] font-medium tracking-[-0.03em] leading-none">
                    Rp {pkg.price}
                  </div>

                  {/* Label Sekali Bayar */}
                  <p
                    className={`mt-4 text-[11px] font-mono uppercase tracking-[0.18em] ${
                      isPopular ? 'text-charcoal/75' : 'text-cream/55'
                    }`}
                  >
                    SEKALI BAYAR
                  </p>

                  {/* Deskripsi Singkat */}
                  <p
                    className={`mt-5 pb-6 border-b text-sm leading-relaxed ${
                      isPopular
                        ? 'text-charcoal/85 border-charcoal/25'
                        : 'text-cream/65 border-cream/15'
                    }`}
                  >
                    {pkg.desc}
                  </p>

                  {/* Daftar Fitur dengan Centang */}
                  <ul className="mt-6 space-y-3.5 text-sm">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <svg
                          viewBox="0 0 20 20"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isPopular ? 'text-charcoal' : 'text-[#8EC5D1]'
                          }`}
                          aria-hidden="true"
                        >
                          <path d="M4.5 10.5L8.2 14.2L15.5 6.2" />
                        </svg>
                        <span
                          className={`leading-snug ${
                            isPopular ? 'text-charcoal/90' : 'text-cream/85'
                          }`}
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tombol CTA di Bawah */}
                
                <div key={pkg.level} className="mt-9 pt-2">
                  <a
                    href={buildWaLink(pkg.level, pkg.price)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                        trackButtonClick({
                          location: 'pricing_card',
                          label: `Pilih ${pkg.level}`,
                          eventName: 'InitiateCheckout',
                          extra: {
                            content_name: `${current.title} - ${pkg.level}`,
                            content_category: current.title,
                            value: numericValue,
                            currency: 'IDR',
                          },
                        })
                      }
                    className={`group flex items-center justify-between gap-4 rounded-sm border pl-5 pr-1.5 py-1.5 text-sm font-medium transition-colors ${
                      isPopular
                        ? 'border-charcoal/75 text-charcoal hover:bg-charcoal/5'
                        : 'border-cream/35 text-cream hover:border-cream/70'
                    }`}
                  >
                    <span>Pilih {pkg.level}</span>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                        isPopular
                          ? 'bg-secondary text-text-on-dark'
                          : 'bg-[#B4DCE3] text-text-primary'
                      }`}
                    >
                      <svg
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        className="h-4 w-4"
                        aria-hidden="true"
                      >
                        <path d="M5 15L15 5" />
                        <path d="M7.5 5H15V12.5" />
                      </svg>
                    </span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}