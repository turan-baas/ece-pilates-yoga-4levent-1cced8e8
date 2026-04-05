"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const services = [
  {
    title: "Reformer Pilates",
    description:
      "Reformer cihazı ile yapılan pilates dersleri, kas tonusunu artırır, esnekliği geliştirir ve duruş bozukluklarını düzeltir. Küçük gruplarla birebir ilgi garanti altında.",
    details: "Bel ve sırt ağrılarını azaltır, core kaslarını güçlendirir ve vücut farkındalığını artırır. Tüm seviyeler için uygundur.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M4 12h16M4 12l4-4M4 12l4 4M20 12l-4-4M20 12l-4 4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    ),
    features: ["Küçük Grup (Max 6 Kişi)", "Tüm Seviyelere Uygun", "Duruş Düzeltme"],
  },
  {
    title: "Yoga Dersleri",
    description:
      "Hatha, Vinyasa ve Yin yoga stilleriyle bedeninizi esnekleştirin, zihninizi sakinleştirin. Nefes çalışmaları ve meditasyon ile bütüncül bir deneyim yaşayın.",
    details: "Stres ve kaygıyı azaltır, uyku kalitesini artırır ve esnekliği geliştirir. Her yaş grubuna uygun programlar mevcuttur.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" strokeLinecap="round" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" strokeLinecap="round" />
        <path d="M12 2v4M2 12h4M18 12h4M12 18v4" strokeLinecap="round" />
      </svg>
    ),
    features: ["Hatha & Vinyasa & Yin", "Meditasyon & Nefes", "Esneklik Odaklı"],
  },
  {
    title: "Özel Ders Programları",
    description:
      "Bireysel ihtiyaçlarınıza göre hazırlanan özel ders programları ile hedeflerinize en hızlı şekilde ulaşın. Sakatlık rehabilitasyonu ve hamilelik dönemine uygun seçenekler mevcuttur.",
    details: "Kişisel değerlendirme sonrası tamamen size özel bir plan oluşturulur. Birebir eğitmenle maksimum verim alırsınız.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    features: ["Birebir Eğitmen", "Kişiye Özel Plan", "Rehabilitasyon Desteği"],
  },
];

export default function Services() {
  useScrollReveal();

  return (
    <section id="hizmetler" className="py-28 lg:py-36 bg-[var(--color-surface)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20 scroll-reveal">
          <p className="text-[var(--color-accent)] text-[0.8rem] uppercase tracking-[0.2em] font-medium mb-4">
            Hizmetler
          </p>
          <h2
            className="font-[family-name:var(--font-playfair)] font-semibold text-[var(--color-primary)]"
            style={{ fontSize: "clamp(2rem, 4vw, 2.75rem)", letterSpacing: "-0.02em" }}
          >
            Sunduğumuz Dersler
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`scroll-reveal scroll-reveal-delay-${index + 1} group bg-white rounded-2xl border border-neutral-200 p-8 lg:p-10 hover:-translate-y-1.5 hover:shadow-xl hover:border-[var(--color-accent)]/40 transition-all duration-300 flex flex-col`}
            >
              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-[var(--color-accent)]/10 flex items-center justify-center text-[var(--color-accent)] mb-6 group-hover:bg-[var(--color-accent)]/20 transition-colors duration-300">
                {service.icon}
              </div>
              {/* Title */}
              <h3 className="font-[family-name:var(--font-playfair)] font-semibold text-xl text-[var(--color-primary)] mb-4">
                {service.title}
              </h3>
              {/* Description */}
              <p className="text-[var(--color-text-muted)] text-base leading-relaxed mb-3">
                {service.description}
              </p>
              <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-6">
                {service.details}
              </p>
              {/* Feature tags */}
              <div className="mt-auto flex flex-wrap gap-2">
                {service.features.map((feature) => (
                  <span
                    key={feature}
                    className="text-xs font-medium px-3 py-1.5 rounded-full bg-[var(--color-accent)]/10 text-[var(--color-accent)]"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16 scroll-reveal">
          <p className="text-[var(--color-text-muted)] mb-6">
            Size en uygun programı birlikte belirleyelim.
          </p>
          <a
            href="#iletisim"
            className="inline-block bg-[var(--color-primary)] text-white text-sm uppercase tracking-[0.15em] font-medium px-10 py-4 rounded-full hover:scale-[1.02] hover:shadow-xl transition-all duration-300"
          >
            Bilgi Alın
          </a>
        </div>
      </div>
    </section>
  );
}
