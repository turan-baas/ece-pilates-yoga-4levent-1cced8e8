"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function Contact() {
  useScrollReveal();

  return (
    <section id="iletisim" className="py-28 lg:py-36 bg-[var(--color-surface)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20 scroll-reveal">
          <p className="text-[var(--color-accent)] text-[0.8rem] uppercase tracking-[0.2em] font-medium mb-4">
            İletişim
          </p>
          <h2
            className="font-[family-name:var(--font-playfair)] font-semibold text-[var(--color-primary)]"
            style={{ fontSize: "clamp(2rem, 4vw, 2.75rem)", letterSpacing: "-0.02em" }}
          >
            Bize Ulaşın
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20">
          {/* Left — Contact Info & Form */}
          <div className="scroll-reveal">
            {/* Contact Details */}
            <div className="space-y-6 mb-12">
              {/* Phone */}
              <a
                href="tel:+905438207454"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-[var(--color-accent)]/10 flex items-center justify-center text-[var(--color-accent)] group-hover:bg-[var(--color-accent)]/20 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-[var(--color-text-muted)]">Telefon</p>
                  <p className="font-medium text-[var(--color-primary)] group-hover:text-[var(--color-accent)] transition-colors">
                    +90 543 820 74 54
                  </p>
                </div>
              </a>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[var(--color-accent)]/10 flex items-center justify-center text-[var(--color-accent)] shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-[var(--color-text-muted)]">Adres</p>
                  <p className="font-medium text-[var(--color-primary)] leading-relaxed">
                    Gül Apartmanı, Konaklar, Levent
                    <br />
                    Selvili Sokağı No:7 D:3, 4
                    <br />
                    34330 Beşiktaş/İstanbul
                  </p>
                </div>
              </div>

              {/* Google Maps Button */}
              <a
                href="https://www.google.com/maps/search/?api=1&query=Ece+Pilates+Yoga+4.Levent+Beşiktaş+İstanbul"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[var(--color-primary)] text-white text-sm uppercase tracking-[0.1em] font-medium px-6 py-3 rounded-full hover:scale-[1.02] hover:shadow-lg transition-all duration-300"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" />
                </svg>
                Google Maps&apos;te Aç
              </a>
            </div>

            {/* Contact Form */}
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <input
                  type="text"
                  placeholder="Adınız Soyadınız"
                  className="w-full px-5 py-3.5 rounded-xl border border-neutral-200 bg-white text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/60 focus:ring-2 focus:ring-[var(--color-accent)]/40 focus:border-[var(--color-accent)] outline-none transition-all text-base"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="E-posta Adresiniz"
                  className="w-full px-5 py-3.5 rounded-xl border border-neutral-200 bg-white text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/60 focus:ring-2 focus:ring-[var(--color-accent)]/40 focus:border-[var(--color-accent)] outline-none transition-all text-base"
                />
              </div>
              <div>
                <textarea
                  rows={4}
                  placeholder="Mesajınız"
                  className="w-full px-5 py-3.5 rounded-xl border border-neutral-200 bg-white text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/60 focus:ring-2 focus:ring-[var(--color-accent)]/40 focus:border-[var(--color-accent)] outline-none transition-all resize-none text-base"
                />
              </div>
              <button
                type="submit"
                className="bg-[var(--color-accent)] text-[var(--color-primary)] text-sm uppercase tracking-[0.15em] font-semibold px-10 py-4 rounded-full hover:scale-[1.02] hover:shadow-xl transition-all duration-300"
              >
                Gönder
              </button>
            </form>
          </div>

          {/* Right — Map placeholder */}
          <div className="scroll-reveal scroll-reveal-delay-1">
            <div className="relative w-full h-full min-h-[400px] rounded-2xl overflow-hidden bg-[var(--color-primary)] border-2 border-[var(--color-accent)]/20">
              {/* Map background pattern */}
              <div
                className="absolute inset-0 opacity-[0.06]"
                style={{
                  backgroundImage:
                    "linear-gradient(0deg, #fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
              />

              {/* Decorative elements */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                {/* Pin icon */}
                <div className="relative mb-6">
                  <div className="w-16 h-16 rounded-full bg-[var(--color-accent)]/20 flex items-center justify-center animate-float">
                    <svg
                      className="w-8 h-8 text-[var(--color-accent)]"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                  </div>
                  {/* Pulse ring */}
                  <div className="absolute inset-0 w-16 h-16 rounded-full border-2 border-[var(--color-accent)]/30 animate-ping" style={{ animationDuration: "2s" }} />
                </div>

                {/* Roads */}
                <div className="absolute w-[200%] h-[1px] bg-white/10 top-1/2 rotate-12" />
                <div className="absolute w-[1px] h-[200%] bg-white/10 left-1/2 rotate-12" />
                <div className="absolute w-[200%] h-[1px] bg-white/5 top-1/3 -rotate-6" />
              </div>

              {/* Bottom overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[var(--color-primary)] to-transparent p-6">
                <p className="font-[family-name:var(--font-playfair)] text-white font-semibold text-lg">
                  Ece Pilates & Yoga
                </p>
                <p className="text-white/60 text-sm mt-1">
                  Selvili Sokağı No:7, 4.Levent, Beşiktaş
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
