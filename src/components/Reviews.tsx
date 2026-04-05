"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const reviews = [
  {
    text: "Ece Pilates'e başladığımdan beri bel ağrılarım neredeyse tamamen geçti. Eğitmenler çok ilgili ve her hareketi doğru yapmamız için büyük özen gösteriyorlar. Reformer pilates derslerinde maksimum 6 kişi olması, bireysel ilgi görmemizi sağlıyor. Herkese gönül rahatlığıyla tavsiye ederim!",
    name: "Ayşe Karagöz",
    label: "Google Yorumu",
    initials: "AK",
    color: "bg-rose-100 text-rose-600",
  },
  {
    text: "Yoga derslerinden sonra hem fiziksel hem zihinsel olarak çok daha iyi hissediyorum. Stüdyonun atmosferi huzur verici ve eğitmenler gerçekten işlerini seviyor. Vinyasa yoga dersleri benim favorim — her dersten sonra kendimi yenilenmiş hissediyorum. 4.Levent'in en güzel köşelerinden biri.",
    name: "Mehmet Yılmaz",
    label: "Google Yorumu",
    initials: "MY",
    color: "bg-blue-100 text-blue-600",
  },
  {
    text: "Hamilelik dönemimde özel program oluşturdular. Kendimi güvende hissettim ve doğum sonrası toparlanmam çok hızlı oldu. Eğitmenler her aşamada yanımdaydı, hareketleri durumuma göre uyarladılar. Şimdi bebeğimle birlikte tekrar devam ediyorum. Müthiş bir ekip!",
    name: "Zeynep Aydın",
    label: "Google Yorumu",
    initials: "ZA",
    color: "bg-amber-100 text-amber-600",
  },
];

function Stars({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          className="w-4 h-4 text-[var(--color-accent)]"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  useScrollReveal();

  return (
    <section id="yorumlar" className="py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 scroll-reveal">
          <p className="text-[var(--color-accent)] text-[0.8rem] uppercase tracking-[0.2em] font-medium mb-4">
            Yorumlar
          </p>
          <h2
            className="font-[family-name:var(--font-playfair)] font-semibold text-[var(--color-primary)] mb-4"
            style={{ fontSize: "clamp(2rem, 4vw, 2.75rem)", letterSpacing: "-0.02em" }}
          >
            Müşterilerimiz Ne Diyor?
          </h2>
          {/* Compact rating line */}
          <div className="flex items-center justify-center gap-3">
            <div className="flex gap-1">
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
            <span className="font-[family-name:var(--font-playfair)] text-xl font-bold text-[var(--color-primary)]">
              4.0
            </span>
            <span className="text-[var(--color-text-muted)] text-sm">
              Google&apos;da
            </span>
          </div>
        </div>

        {/* Review Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {reviews.map((review, index) => (
            <div
              key={review.name}
              className={`scroll-reveal scroll-reveal-delay-${index + 1} bg-white rounded-2xl shadow-sm border border-neutral-100 p-8 lg:p-10 relative flex flex-col hover:shadow-md transition-shadow duration-300`}
            >
              {/* Quote mark */}
              <svg
                className="absolute top-6 right-6 w-10 h-10 text-[var(--color-accent)] opacity-15"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609L9.978 5.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H0z" />
              </svg>

              {/* Stars at top */}
              <div className="mb-4">
                <Stars />
              </div>

              {/* Review text */}
              <p className="text-[var(--color-text)] leading-relaxed mb-8 text-base flex-1">
                &ldquo;{review.text}&rdquo;
              </p>

              {/* Reviewer info with avatar */}
              <div className="flex items-center gap-3 pt-6 border-t border-neutral-100">
                {/* Avatar circle with initials */}
                <div className={`w-11 h-11 rounded-full ${review.color} flex items-center justify-center font-semibold text-sm shrink-0`}>
                  {review.initials}
                </div>
                <div>
                  <p className="font-semibold text-sm text-[var(--color-primary)]">
                    {review.name}
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)]">{review.label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
