"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const stats = [
  { number: "4+", label: "Yıllık Deneyim" },
  { number: "500+", label: "Mutlu Üye" },
  { number: "15+", label: "Haftalık Ders" },
  { number: "3", label: "Uzman Eğitmen" },
];

export default function About() {
  useScrollReveal();

  return (
    <section id="hakkimizda" className="py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Text */}
          <div className="scroll-reveal">
            <p className="text-[var(--color-accent)] text-[0.8rem] uppercase tracking-[0.2em] font-medium mb-4">
              Hakkımızda
            </p>
            <h2
              className="font-[family-name:var(--font-playfair)] font-semibold text-[var(--color-primary)] mb-8"
              style={{ fontSize: "clamp(2rem, 4vw, 2.75rem)", letterSpacing: "-0.02em" }}
            >
              Dengeli Yaşamın
              <br />
              Adresi
            </h2>
            <div className="space-y-6 text-[var(--color-text-muted)] leading-relaxed">
              <p>
                4.Levent&apos;in kalbinde, Konaklar Mahallesi&apos;nin huzurlu atmosferinde
                yer alan stüdyomuz, pilates ve yogayı sadece bir egzersiz değil, bir yaşam
                biçimi olarak benimseyenler için tasarlandı. Selvili Sokağı&apos;ndaki samimi
                mekanımızda, her seviyeye uygun derslerle bedeninizi ve zihninizi
                dönüştürüyoruz.
              </p>
              <p>
                Eğitmenlerimiz, yıllarca süren deneyim ve sürekli gelişimle, her
                öğrencimize kişisel bir yaklaşım sunuyor. Küçük grup derslerimizde bireysel
                ilgi, doğru form ve güvenli bir pratik ortamı garanti altında. Amacımız,
                her dersten sonra kendinizi daha güçlü, daha esnek ve daha huzurlu
                hissetmeniz.
              </p>
              <p>
                İstanbul&apos;un en prestijli semtlerinden biri olan Beşiktaş 4.Levent&apos;te,
                modern yaşamın stresinden uzaklaşıp kendi bedeninize yatırım yapabileceğiniz
                bir alan yarattık. Siz de bu yolculuğa katılın.
              </p>
            </div>
          </div>

          {/* Visual right side — stats grid + studio illustration */}
          <div className="scroll-reveal scroll-reveal-delay-1">
            <div className="relative">
              {/* Studio lifestyle illustration */}
              <div className="relative w-full aspect-[4/3] rounded-3xl bg-[var(--color-surface)] overflow-hidden">
                {/* Decorative yoga/pilates illustration using SVG */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg viewBox="0 0 400 300" fill="none" className="w-full h-full opacity-15" preserveAspectRatio="xMidYMid slice">
                    {/* Lotus flower */}
                    <ellipse cx="200" cy="220" rx="80" ry="20" fill="var(--color-accent)" opacity="0.3" />
                    <path d="M200 100 C200 100 160 160 200 200 C240 160 200 100 200 100Z" fill="var(--color-accent)" opacity="0.5" />
                    <path d="M200 100 C200 100 140 140 170 200 C210 160 200 100 200 100Z" fill="var(--color-accent)" opacity="0.4" />
                    <path d="M200 100 C200 100 260 140 230 200 C190 160 200 100 200 100Z" fill="var(--color-accent)" opacity="0.4" />
                    <path d="M200 100 C200 100 120 130 155 200 C200 150 200 100 200 100Z" fill="var(--color-accent)" opacity="0.3" />
                    <path d="M200 100 C200 100 280 130 245 200 C200 150 200 100 200 100Z" fill="var(--color-accent)" opacity="0.3" />
                    {/* Circles */}
                    <circle cx="100" cy="80" r="30" stroke="var(--color-accent)" strokeWidth="1" opacity="0.2" />
                    <circle cx="320" cy="60" r="20" stroke="var(--color-accent)" strokeWidth="1" opacity="0.2" />
                    <circle cx="340" cy="240" r="25" stroke="var(--color-accent)" strokeWidth="1" opacity="0.15" />
                  </svg>
                </div>

                {/* Floating accent elements */}
                <div className="absolute top-6 right-6 w-16 h-16 rounded-full bg-[var(--color-accent)]/15 animate-float" />
                <div className="absolute bottom-8 left-8 w-12 h-12 rounded-xl border-2 border-[var(--color-accent)]/25 animate-float-reverse" />

                {/* Center content — Google rating card */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg px-8 py-6 text-center">
                    <div className="flex gap-1.5 justify-center mb-2">
                      {[1, 2, 3, 4].map((i) => (
                        <svg
                          key={i}
                          className="w-5 h-5 text-[var(--color-accent)]"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                      <svg
                        className="w-5 h-5 text-neutral-300"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </div>
                    <span className="font-[family-name:var(--font-playfair)] text-4xl font-bold text-[var(--color-primary)] leading-none">
                      4.0
                    </span>
                    <p className="text-[var(--color-text-muted)] text-xs mt-1">
                      Google Değerlendirmesi
                    </p>
                  </div>
                </div>
              </div>

              {/* Stats grid below the illustration */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-[var(--color-surface)] rounded-xl px-4 py-5 text-center"
                  >
                    <span className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-[var(--color-primary)] block">
                      {stat.number}
                    </span>
                    <span className="text-[var(--color-text-muted)] text-xs mt-1 block">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
