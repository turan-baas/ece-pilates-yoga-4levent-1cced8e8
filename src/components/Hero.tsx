"use client";

export default function Hero() {
  return (
    <section
      id="anasayfa"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[var(--color-primary)]">
        {/* Gradient mesh */}
        <div
          className="absolute inset-0 opacity-60 animate-gradient"
          style={{
            background:
              "radial-gradient(ellipse at 20% 50%, #E8A838 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, #3d3425 0%, transparent 50%), radial-gradient(ellipse at 60% 80%, #E8A838 0%, transparent 40%)",
            backgroundSize: "200% 200%",
          }}
        />
        {/* Dot grid texture */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      {/* Floating geometric shapes */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Large circle */}
        <div
          className="absolute -top-20 -right-20 w-[500px] h-[500px] rounded-full border border-white/[0.06] animate-float-slow"
        />
        {/* Medium circle */}
        <div
          className="absolute top-1/3 -left-16 w-72 h-72 rounded-full bg-[var(--color-accent)]/[0.07] animate-float"
        />
        {/* Small accent circle */}
        <div
          className="absolute bottom-1/4 right-1/4 w-32 h-32 rounded-full bg-[var(--color-accent)]/[0.12] animate-float-reverse"
        />
        {/* Rotated square */}
        <div
          className="absolute top-1/4 right-1/3 w-40 h-40 border border-white/[0.05] rotate-45 animate-float"
        />
        {/* Diagonal line */}
        <div
          className="absolute top-0 left-1/2 w-[1px] h-full bg-gradient-to-b from-transparent via-white/[0.06] to-transparent"
        />
        {/* Small decorative circle */}
        <div
          className="absolute bottom-1/3 left-1/4 w-4 h-4 rounded-full bg-[var(--color-accent)]/40 animate-float-reverse"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <p
          className="text-[var(--color-accent)] text-[0.8rem] uppercase tracking-[0.25em] font-medium mb-6"
          style={{ animation: "fade-in-up 0.8s ease-out 0.2s forwards", opacity: 0 }}
        >
          4.Levent, Beşiktaş
        </p>
        <h1
          className="font-[family-name:var(--font-playfair)] text-white font-bold leading-[1.05] mb-8"
          style={{
            fontSize: "clamp(2.75rem, 8vw, 5rem)",
            letterSpacing: "-0.04em",
            animation: "fade-in-up 0.8s ease-out 0.4s forwards",
            opacity: 0,
          }}
        >
          Ece Pilates
          <br />
          <span className="text-[var(--color-accent)]">&</span> Yoga
        </h1>
        <p
          className="text-white/70 text-lg lg:text-xl max-w-xl mx-auto mb-12 font-[family-name:var(--font-inter)]"
          style={{
            lineHeight: 1.7,
            animation: "fade-in-up 0.8s ease-out 0.6s forwards",
            opacity: 0,
          }}
        >
          Bedeninizle uyum içinde, zihninizle barışık bir yaşamın kapılarını aralayın.
        </p>
        <div style={{ animation: "fade-in-up 0.8s ease-out 0.8s forwards", opacity: 0 }}>
          <a
            href="#hizmetler"
            className="inline-block bg-[var(--color-accent)] text-[var(--color-primary)] text-sm uppercase tracking-[0.15em] font-medium px-10 py-4 rounded-full hover:scale-[1.03] hover:shadow-2xl hover:brightness-110 transition-all duration-300"
          >
            Keşfedin
          </a>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--color-bg)] to-transparent" />
    </section>
  );
}
