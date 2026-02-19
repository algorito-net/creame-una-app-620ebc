"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const CAT_PROFILES = [
  {
    id: 1,
    name: "Luna",
    breed: "Persa",
    age: "2 años",
    tags: ["juguetona", "cariñosa"],
    seed: "cat-luna",
  },
  {
    id: 2,
    name: "Mochi",
    breed: "Scottish Fold",
    age: "3 años",
    tags: ["dormilón", "curioso"],
    seed: "cat-mochi",
  },
  {
    id: 3,
    name: "Simba",
    breed: "Maine Coon",
    age: "4 años",
    tags: ["aventurero", "sociable"],
    seed: "cat-simba",
  },
];

const STATS = [
  { label: "Gatos Registrados", value: "12,400+", icon: "🐱" },
  { label: "Matches Felinos", value: "8,200+", icon: "💕" },
  { label: "Ciudades", value: "45+", icon: "🏙️" },
];

const FEATURES = [
  {
    icon: "🐾",
    title: "Perfiles Detallados",
    description:
      "Crea un perfil completo para tu gato con fotos, personalidad y datos de raza.",
  },
  {
    icon: "💘",
    title: "Match Inteligente",
    description:
      "Nuestro algoritmo conecta gatos compatibles según temperamento y estilo de vida.",
  },
  {
    icon: "🏠",
    title: "Seguro y Confiable",
    description:
      "Todos los perfiles son verificados. La seguridad de tu felino es nuestra prioridad.",
  },
  {
    icon: "✨",
    title: "Playdates y Más",
    description:
      "Organiza encuentros, amistades y hasta romance para tu compañero peludo.",
  },
];

export default function HomePage() {
  const [mounted, setMounted] = useState(false);
  const [activeProfile, setActiveProfile] = useState(0);

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      setActiveProfile((prev) => (prev + 1) % CAT_PROFILES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🐱</span>
              <span
                className="text-xl font-bold text-primary"
                style={{ fontFamily: "var(--font-bricolage-grotesque)" }}
              >
                PurrMatch
              </span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <Link
                href="/cats"
                className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium"
              >
                Explorar Gatos
              </Link>
              <Link
                href="#features"
                className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium"
              >
                Cómo Funciona
              </Link>
              <Link
                href="#about"
                className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium"
              >
                Acerca de
              </Link>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href="/cats"
                className="hidden sm:block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Iniciar Sesión
              </Link>
              <Link
                href="/cats/new"
                className="rounded-lg px-4 py-2 text-sm font-medium bg-primary text-primary-foreground hover:opacity-90 active:scale-95 transition-all"
              >
                Crear Perfil
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-16 min-h-screen flex items-center">
        {/* Background decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div
              className={`space-y-8 ${mounted ? "animate-in fade-in slide-in-from-bottom-4 duration-700" : "opacity-0"}`}
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 border border-border bg-card text-sm text-muted-foreground">
                <span className="text-base">🐾</span>
                <span>La app de citas para gatos #1</span>
              </div>

              {/* Headline */}
              <div className="space-y-3">
                <h1
                  className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight"
                  style={{ fontFamily: "var(--font-bricolage-grotesque)" }}
                >
                  Encuentra el{" "}
                  <span className="text-primary relative">
                    Purrfect
                    <svg
                      className="absolute -bottom-2 left-0 w-full"
                      viewBox="0 0 200 8"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M1 5.5C50 1.5 100 7.5 199 3.5"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        className="text-primary"
                      />
                    </svg>
                  </span>{" "}
                  <br />
                  Match 💕
                </h1>
                <p
                  className="text-lg sm:text-xl text-muted-foreground max-w-lg leading-relaxed"
                  style={{ fontFamily: "var(--font-dm-sans)" }}
                >
                  Conecta a tu felino con compañeros compatibles para amistad,
                  juego y romance. Porque tu gato también merece encontrar el
                  amor.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/cats"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl px-8 py-4 text-base font-semibold bg-primary text-primary-foreground hover:opacity-90 active:scale-95 transition-all shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30"
                  style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
                >
                  <span>🔍</span>
                  Explorar Gatos
                  <span className="group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </Link>
                <Link
                  href="/cats/new"
                  className="inline-flex items-center justify-center gap-2 rounded-xl px-8 py-4 text-base font-semibold border border-border bg-card hover:bg-muted active:scale-95 transition-all"
                  style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
                >
                  <span>✨</span>
                  Crear Perfil
                </Link>
              </div>

              {/* Social proof */}
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  {["user1", "user2", "user3", "user4"].map((seed) => (
                    <img
                      key={seed}
                      src={`https://picsum.photos/seed/${seed}/40/40`}
                      alt={`Dueño de gato ${seed}`}
                      className="w-9 h-9 rounded-full border-2 border-background object-cover"
                    />
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1 text-sm font-medium">
                    <span className="text-yellow-400">★★★★★</span>
                    <span className="text-foreground">4.9/5</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    +12,400 gatos registrados
                  </p>
                </div>
              </div>
            </div>

            {/* Right — Cat Illustration / Card Stack */}
            <div
              className={`relative flex items-center justify-center ${mounted ? "animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200" : "opacity-0"}`}
            >
              {/* Card Stack */}
              <div className="relative w-full max-w-sm mx-auto">
                {CAT_PROFILES.map((cat, index) => {
                  const isActive = index === activeProfile;
                  const isNext = index === (activeProfile + 1) % CAT_PROFILES.length;
                  const offset = index - activeProfile;
                  const normalizedOffset =
                    offset < 0
                      ? offset + CAT_PROFILES.length
                      : offset;

                  return (
                    <div
                      key={cat.id}
                      className={`absolute inset-0 rounded-2xl border border-border bg-card shadow-xl overflow-hidden transition-all duration-500 ${
                        isActive
                          ? "translate-y-0 rotate-0 scale-100 z-30 shadow-2xl"
                          : isNext
                            ? "translate-y-4 rotate-2 scale-95 z-20"
                            : "translate-y-8 rotate-3 scale-90 z-10"
                      }`}
                      style={{
                        opacity: normalizedOffset <= 2 ? 1 : 0,
                      }}
                    >
                      <div className="relative">
                        <img
                          src={`https://picsum.photos/seed/${cat.seed}/400/280`}
                          alt={`Foto de ${cat.name}`}
                          className="w-full h-72 object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />

                        {/* Match badge */}
                        {isActive && (
                          <div className="absolute top-4 right-4 rounded-full px-3 py-1 bg-primary text-primary-foreground text-xs font-bold animate-in fade-in zoom-in duration-300">
                            ✨ Match!
                          </div>
                        )}
                      </div>

                      <div className="p-5 space-y-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3
                              className="text-xl font-bold text-foreground"
                              style={{
                                fontFamily: "var(--font-bricolage-grotesque)",
                              }}
                            >
                              {cat.name}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              {cat.breed} • {cat.age}
                            </p>
                          </div>
                          <div className="text-2xl">😻</div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {cat.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full px-2.5 py-0.5 text-xs font-medium bg-muted text-muted-foreground border border-border"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="flex gap-3 pt-1">
                          <button className="flex-1 rounded-lg py-2.5 border border-border bg-muted hover:bg-muted/80 active:scale-95 transition-all text-lg">
                            ❌
                          </button>
                          <button className="flex-1 rounded-lg py-2.5 bg-primary text-primary-foreground hover:opacity-90 active:scale-95 transition-all text-lg">
                            💕
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}

                {/* Spacer for height */}
                <div className="invisible rounded-2xl border border-border bg-card">
                  <div className="h-72 w-full" />
                  <div className="p-5 space-y-3">
                    <div className="h-6 w-32" />
                    <div className="h-4 w-24" />
                    <div className="flex gap-2">
                      <div className="h-6 w-16" />
                      <div className="h-6 w-16" />
                    </div>
                    <div className="flex gap-3 pt-1">
                      <div className="flex-1 h-10" />
                      <div className="flex-1 h-10" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating decorations */}
              <div className="absolute -top-6 -left-6 text-4xl animate-bounce">
                🐾
              </div>
              <div
                className="absolute -bottom-4 -right-4 text-3xl"
                style={{ animation: "bounce 2s infinite 0.5s" }}
              >
                💫
              </div>
              <div
                className="absolute top-1/2 -right-8 text-2xl"
                style={{ animation: "bounce 2s infinite 1s" }}
              >
                ❤️
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {STATS.map((stat, i) => (
              <div
                key={i}
                className="text-center space-y-2 animate-in fade-in slide-in-from-bottom-4"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="text-3xl">{stat.icon}</div>
                <div
                  className="text-3xl sm:text-4xl font-bold text-primary"
                  style={{ fontFamily: "var(--font-bricolage-grotesque)" }}
                >
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Cats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 border border-border bg-card text-sm text-muted-foreground">
              <span>🌟</span>
              <span>Gatos Destacados</span>
            </div>
            <h2
              className="text-3xl sm:text-4xl font-bold"
              style={{ fontFamily: "var(--font-bricolage-grotesque)" }}
            >
              Conoce a Nuestros Felinos
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Descubre gatos increíbles esperando encontrar su match perfecto.
              Cada uno con su propia personalidad y encanto.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                name: "Nala",
                breed: "Ragdoll",
                age: "1 año",
                seed: "nala-cat",
                tags: ["cariñosa", "tranquila", "indoor"],
                emoji: "😸",
              },
              {
                name: "Thor",
                breed: "British Shorthair",
                age: "3 años",
                seed: "thor-cat",
                tags: ["juguetón", "curioso", "activo"],
                emoji: "😼",
              },
              {
                name: "Cleo",
                breed: "Siamés",
                age: "2 años",
                seed: "cleo-cat",
                tags: ["vocal", "inteligente", "social"],
                emoji: "🐱",
              },
            ].map((cat, i) => (
              <div
                key={i}
                className="group rounded-2xl border border-border bg-card shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-200 overflow-hidden cursor-pointer"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={`https://picsum.photos/seed/${cat.seed}/400/300`}
                    alt={`Foto de ${cat.name}`}
                    className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card/60 via-transparent to-transparent" />
                  <div className="absolute top-3 right-3 w-10 h-10 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center text-xl border border-border">
                    {cat.emoji}
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3
                        className="text-lg font-bold text-foreground"
                        style={{ fontFamily: "var(--font-bricolage-grotesque)" }}
                      >
                        {cat.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {cat.breed} • {cat.age}
                      </p>
                    </div>
                    <button className="w-9 h-9 rounded-full border border-border bg-muted hover:bg-primary hover:text-primary-foreground hover:border-primary active:scale-95 transition-all flex items-center justify-center text-sm">
                      💕
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {cat.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full px-2.5 py-0.5 text-xs font-medium bg-muted text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/cats"
              className="inline-flex items-center gap-2 rounded-xl px-8 py-4 text-base font-semibold border border-border bg-card hover:bg-muted active:scale-95 transition-all"
              style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
            >
              Ver todos los gatos
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 border border-border bg-card text-sm text-muted-foreground">
              <span>✨</span>
              <span>Características</span>
            </div>
            <h2
              className="text-3xl sm:text-4xl font-bold"
              style={{ fontFamily: "var(--font-bricolage-grotesque)" }}
            >
              ¿Por qué PurrMatch?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Diseñada específicamente para conectar gatos y sus dueños de la
              manera más segura y divertida posible.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((feature, i) => (
              <div
                key={i}
                className="rounded-2xl border border-border bg-card p-6 space-y-4 hover:shadow-md hover:scale-[1.02] transition-all duration-200"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-2xl">
                  {feature.icon}
                </div>
                <h3
                  className="text-lg font-bold text-foreground"
                  style={{ fontFamily: "var(--font-bricolage-grotesque)" }}
                >
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h2
              className="text-3xl sm:text-4xl font-bold"
              style={{ fontFamily: "var(--font-bricolage-grotesque)" }}
            >
              Cómo Funciona
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Tres simples pasos para encontrar el compañero perfecto para tu
              felino.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                icon: "📷",
                title: "Crea el Perfil",
                description:
                  "Sube fotos adorables de tu gato, agrega su personalidad y características únicas.",
              },
              {
                step: "02",
                icon: "👀",
                title: "Explora y Desliza",
                description:
                  "Navega entre perfiles compatibles y dale like a los que le gusten a tu gato.",
              },
              {
                step: "03",
                icon: "🎉",
                title: "¡Es un Match!",
                description:
                  "Cuando hay match mutuo, coordinen un encuentro y dejen que la magia suceda.",
              },
            ].map((step, i) => (
              <div key={i} className="relative text-center space-y-4">
                {i < 2 && (
                  <div className="hidden md:block absolute top-8 left-[calc(50%+2rem)] right-0 border-t-2 border-dashed border-border" />
                )}
                <div className="relative inline-flex">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-2xl">
                    {step.icon}
                  </div>
                  <span
                    className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center"
                    style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
                  >
                    {i + 1}
                  </span>
                </div>
                <h3
                  className="text-xl font-bold text-foreground"
                  style={{ fontFamily: "var(--font-bricolage-grotesque)" }}
                >
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hero Banner CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden border border-border bg-card">
            <img
              src="https://picsum.photos/seed/cat-banner/1200/400"
              alt="Gatos disfrutando de PurrMatch"
              className="absolute inset-0 w-full h-full object-cover opacity-20"
            />
            <div className="relative p-10 sm:p-16 text-center space-y-8">
              <div className="space-y-4">
                <div className="text-5xl">🐱💕🐱</div>
                <h2
                  className="text-3xl sm:text-5xl font-bold"
                  style={{ fontFamily: "var(--font-bricolage-grotesque)" }}
                >
                  Tu gato merece
                  <br />
                  <span className="text-primary">el amor verdadero</span>
                </h2>
                <p className="text-muted-foreground max-w-lg mx-auto text-lg">
                  Únete a miles de dueños de gatos que ya encontraron el match
                  perfecto. ¡Es gratis y fácil!
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/cats/new"
                  className="group inline-flex items-center gap-2 rounded-xl px-8 py-4 text-base font-semibold bg-primary text-primary-foreground hover:opacity-90 active:scale-95 transition-all shadow-lg shadow-primary/20"
                  style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
                >
                  <span>✨</span>
                  Crear Perfil Gratis
                  <span className="group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </Link>
                <Link
                  href="/cats"
                  className="inline-flex items-center gap-2 rounded-xl px-8 py-4 text-base font-semibold border border-border bg-background hover:bg-muted active:scale-95 transition-all"
                  style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
                >
                  <span>🔍</span>
                  Explorar Primero
                </Link>
              </div>

              <p className="text-xs text-muted-foreground">
                Sin tarjeta de crédito • Registro en 2 minutos • 100% gratuito
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2
              className="text-3xl sm:text-4xl font-bold"
              style={{ fontFamily: "var(--font-bricolage-grotesque)" }}
            >
              Lo que dicen nuestros usuarios
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                text: "¡Michi encontró su mejor amiga en solo 3 días! Ahora se ven todos los fines de semana para jugar.",
                name: "María García",
                cat: "Dueña de Michi",
                seed: "maria-user",
              },
              {
                text: "La app es súper fácil de usar y los matches son muy precisos. Thor ya tiene 2 amigos del alma.",
                name: "Carlos López",
                cat: "Dueño de Thor",
                seed: "carlos-user",
              },
              {
                text: "Increíble experiencia. Luna es mucho más feliz desde que encontró compañía. ¡100% recomendado!",
                name: "Ana Martínez",
                cat: "Dueña de Luna",
                seed: "ana-user",
              },
            ].map((testimonial, i) => (
              <div
                key={i}
                className="rounded-2xl border border-border bg-card p-6 space-y-4 hover:shadow-md transition-all"
              >
                <div className="flex text-yellow-400 text-sm">★★★★★</div>
                <p className="text-muted-foreground text-sm leading-relaxed italic">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-2">
                  <img
                    src={`https://picsum.photos/seed/${testimonial.seed}/40/40`}
                    alt={`Foto de ${testimonial.name}`}
                    className="w-10 h-10 rounded-full object-cover border-2 border-border"
                  />
                  <div>
                    <div className="text-sm font-semibold text-foreground">
                      {testimonial.name}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {testimonial.cat}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🐱</span>
                <span
                  className="text-xl font-bold text-primary"
                  style={{ fontFamily: "var(--font-bricolage-grotesque)" }}
                >
                  PurrMatch
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                La aplicación de citas para gatos más adorable del mundo. 🐾
              </p>
            </div>

            {[
              {
                title: "App",
                links: ["Explorar Gatos", "Crear Perfil", "Cómo Funciona", "Precios"],
              },
              {
                title: "Compañía",
                links: ["Acerca de", "Blog", "Contacto", "Prensa"],
              },
              {
                title: "Legal",
                links: ["Privacidad", "Términos", "Cookies", "Seguridad"],
              },
            ].map((col) => (
              <div key={col.title} className="space-y-4">
                <h4
                  className="text-sm font-semibold text-foreground"
                  style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
                >
                  {col.title}
                </h4>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground">
              © 2026 PurrMatch. Hecho con 💕 para los gatos del mundo.
            </p>
            <div className="flex items-center gap-4 text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors text-sm">
                🐦 Twitter
              </a>
              <a href="#" className="hover:text-foreground transition-colors text-sm">
                📸 Instagram
              </a>
              <a href="#" className="hover:text-foreground transition-colors text-sm">
                💼 LinkedIn
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}