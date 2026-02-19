"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface Cat {
  id: number;
  name: string;
  breed: string;
  age_years: number;
  age_months: number;
  gender: string;
  bio: string;
  photo_url: string;
  location: string;
  is_indoor: boolean;
  is_neutered: boolean;
  personality_tags: string[];
  owner_name: string;
  owner_email: string;
}

interface Match {
  match_id: number;
  matched_at: string;
  cat: Cat;
}

const DEMO_MATCHES: Match[] = [
  {
    match_id: 1,
    matched_at: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    cat: {
      id: 2,
      name: "Luna",
      breed: "Persa",
      age_years: 2,
      age_months: 3,
      gender: "female",
      bio: "Me encanta dormir al sol y ronronear junto a alguien especial 🌙✨",
      photo_url: "https://picsum.photos/seed/cat-luna/400/400",
      location: "Madrid, ES",
      is_indoor: true,
      is_neutered: true,
      personality_tags: ["cariñosa", "tranquila", "mimosa"],
      owner_name: "Sofía Martínez",
      owner_email: "sofia@example.com",
    },
  },
  {
    match_id: 2,
    matched_at: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
    cat: {
      id: 5,
      name: "Mochi",
      breed: "Scottish Fold",
      age_years: 1,
      age_months: 8,
      gender: "male",
      bio: "Juguetón y curioso, busco a mi compañera de aventuras 🐾",
      photo_url: "https://picsum.photos/seed/cat-mochi/400/400",
      location: "Barcelona, ES",
      is_indoor: true,
      is_neutered: true,
      personality_tags: ["juguetón", "curioso", "activo"],
      owner_name: "Carlos Ruiz",
      owner_email: "carlos@example.com",
    },
  },
  {
    match_id: 3,
    matched_at: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    cat: {
      id: 8,
      name: "Nala",
      breed: "Maine Coon",
      age_years: 3,
      age_months: 0,
      gender: "female",
      bio: "Grande, majestuosa y con mucho amor para dar 👑🐱",
      photo_url: "https://picsum.photos/seed/cat-nala/400/400",
      location: "Valencia, ES",
      is_indoor: false,
      is_neutered: true,
      personality_tags: ["majestuosa", "independiente", "cariñosa"],
      owner_name: "Elena López",
      owner_email: "elena@example.com",
    },
  },
  {
    match_id: 4,
    matched_at: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    cat: {
      id: 11,
      name: "Oliver",
      breed: "Ragdoll",
      age_years: 4,
      age_months: 2,
      gender: "male",
      bio: "El más suave de los abrazos y el ronroneo más fuerte 💤",
      photo_url: "https://picsum.photos/seed/cat-oliver/400/400",
      location: "Sevilla, ES",
      is_indoor: true,
      is_neutered: true,
      personality_tags: ["tranquilo", "suave", "amoroso"],
      owner_name: "Andrés Fernández",
      owner_email: "andres@example.com",
    },
  },
  {
    match_id: 5,
    matched_at: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(),
    cat: {
      id: 14,
      name: "Cleo",
      breed: "Siamés",
      age_years: 2,
      age_months: 7,
      gender: "female",
      bio: "Reina del hogar, vocal y apasionada 🎭💜",
      photo_url: "https://picsum.photos/seed/cat-cleo/400/400",
      location: "Bilbao, ES",
      is_indoor: true,
      is_neutered: false,
      personality_tags: ["vocal", "inteligente", "regia"],
      owner_name: "Isabel Torres",
      owner_email: "isabel@example.com",
    },
  },
  {
    match_id: 6,
    matched_at: new Date(Date.now() - 1000 * 60 * 60 * 96).toISOString(),
    cat: {
      id: 17,
      name: "Simba",
      breed: "Bengalí",
      age_years: 1,
      age_months: 11,
      gender: "male",
      bio: "Salvaje en espíritu, tierno en el corazón 🌿🐯",
      photo_url: "https://picsum.photos/seed/cat-simba/400/400",
      location: "Zaragoza, ES",
      is_indoor: false,
      is_neutered: true,
      personality_tags: ["salvaje", "energético", "leal"],
      owner_name: "Marcos Díaz",
      owner_email: "marcos@example.com",
    },
  },
];

function timeAgo(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffMins < 60) return `hace ${diffMins} min`;
  if (diffHours < 24) return `hace ${diffHours}h`;
  return `hace ${diffDays}d`;
}

function genderIcon(gender: string) {
  if (gender === "female") return "♀️";
  if (gender === "male") return "♂️";
  return "⚥";
}

function ageLabel(years: number, months: number) {
  if (years === 0) return `${months} meses`;
  if (months === 0) return `${years} año${years !== 1 ? "s" : ""}`;
  return `${years}a ${months}m`;
}

export default function MatchesPage() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [revealedEmails, setRevealedEmails] = useState<Set<number>>(new Set());
  const [copiedId, setCopiedId] = useState<number | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMatches(DEMO_MATCHES);
      setLoading(false);
    }, 900);
    return () => clearTimeout(timer);
  }, []);

  function toggleEmail(matchId: number) {
    setRevealedEmails((prev) => {
      const next = new Set(prev);
      if (next.has(matchId)) {
        next.delete(matchId);
      } else {
        next.add(matchId);
      }
      return next;
    });
  }

  async function copyEmail(matchId: number, email: string) {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedId(matchId);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // fallback: silently ignore
    }
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/60 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-foreground hover:text-primary transition-colors"
          >
            <span className="text-2xl">🐱</span>
            <span
              className="text-xl font-bold"
              style={{ fontFamily: "var(--font-bricolage-grotesque)" }}
            >
              PurrMatch
            </span>
          </Link>
          <nav className="flex items-center gap-2 sm:gap-4">
            <Link
              href="/cats"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5 rounded-lg hover:bg-muted"
            >
              Explorar
            </Link>
            <Link
              href="/swipe"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5 rounded-lg hover:bg-muted"
            >
              Swipe
            </Link>
            <span className="text-sm font-semibold text-primary px-3 py-1.5 rounded-lg bg-primary/10">
              💞 Matches
            </span>
          </nav>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
        {/* Page title */}
        <div className="mb-10 text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-4">
            <span>💞</span>
            <span>Conexiones mutuas</span>
          </div>
          <h1
            className="text-4xl sm:text-5xl font-bold text-foreground mb-3"
            style={{ fontFamily: "var(--font-bricolage-grotesque)" }}
          >
            Tus Matches
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            ¡Estos gatitos también les gustaste! Contacta a sus dueños y organiza una cita.
          </p>
          {!loading && (
            <div className="mt-4 inline-flex items-center gap-2 bg-muted rounded-full px-4 py-1.5 text-sm text-muted-foreground">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse inline-block" />
              {matches.length} match{matches.length !== 1 ? "es" : ""} encontrado
              {matches.length !== 1 ? "s" : ""}
            </div>
          )}
        </div>

        {/* Loading skeleton */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden animate-pulse"
              >
                <div className="aspect-square bg-muted" />
                <div className="p-5 space-y-3">
                  <div className="h-5 bg-muted rounded-lg w-2/3" />
                  <div className="h-4 bg-muted rounded-lg w-1/2" />
                  <div className="flex gap-2">
                    <div className="h-6 bg-muted rounded-full w-16" />
                    <div className="h-6 bg-muted rounded-full w-20" />
                  </div>
                  <div className="h-4 bg-muted rounded-lg w-full" />
                  <div className="h-10 bg-muted rounded-lg w-full" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty state */}
        {!loading && matches.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="text-7xl mb-6">🙀</div>
            <h2
              className="text-2xl font-bold text-foreground mb-2"
              style={{ fontFamily: "var(--font-bricolage-grotesque)" }}
            >
              Aún no tienes matches
            </h2>
            <p className="text-muted-foreground max-w-sm mb-8">
              Sigue explorando y dando likes. ¡El match purrfecto está a un swipe de distancia!
            </p>
            <Link
              href="/swipe"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold hover:opacity-90 active:scale-95 transition-all duration-200"
            >
              <span>💫</span>
              <span>Ir a Swipe</span>
            </Link>
          </div>
        )}

        {/* Matches grid */}
        {!loading && matches.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {matches.map((match, index) => {
              const { cat } = match;
              const isEmailRevealed = revealedEmails.has(match.match_id);
              const wasCopied = copiedId === match.match_id;

              return (
                <article
                  key={match.match_id}
                  className={cn(
                    "rounded-2xl border border-border bg-card shadow-sm hover:shadow-md",
                    "hover:scale-[1.02] transition-all duration-200 overflow-hidden",
                    "animate-in fade-in slide-in-from-bottom-4",
                  )}
                  style={{ animationDelay: `${index * 80}ms`, animationDuration: "500ms" }}
                >
                  {/* Cat photo */}
                  <div className="relative aspect-square overflow-hidden">
                    <img
                      src={cat.photo_url || `https://picsum.photos/seed/cat-${cat.id}/400/400`}
                      alt={`Foto de ${cat.name}`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://picsum.photos/seed/cat-${cat.id}/400/400`;
                      }}
                    />

                    {/* Match badge overlay */}
                    <div className="absolute top-3 left-3">
                      <span className="inline-flex items-center gap-1 bg-primary text-primary-foreground rounded-full px-3 py-1 text-xs font-bold shadow-lg">
                        💞 Match
                      </span>
                    </div>

                    {/* Time ago badge */}
                    <div className="absolute top-3 right-3">
                      <span className="inline-flex items-center gap-1 bg-background/80 backdrop-blur-sm text-foreground rounded-full px-2.5 py-1 text-xs font-medium shadow-sm">
                        🕐 {timeAgo(match.matched_at)}
                      </span>
                    </div>

                    {/* Gender gradient overlay bottom */}
                    <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-card/90 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
                      <div>
                        <h2
                          className="text-xl font-bold text-foreground leading-tight drop-shadow"
                          style={{ fontFamily: "var(--font-bricolage-grotesque)" }}
                        >
                          {cat.name}{" "}
                          <span className="text-base font-normal">{genderIcon(cat.gender)}</span>
                        </h2>
                        <p className="text-sm text-muted-foreground">
                          {cat.breed} · {ageLabel(cat.age_years, cat.age_months)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card body */}
                  <div className="p-5 space-y-4">
                    {/* Personality tags */}
                    {cat.personality_tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {cat.personality_tags.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-primary/10 text-primary px-2.5 py-0.5 text-xs font-medium capitalize"
                          >
                            {tag}
                          </span>
                        ))}
                        {cat.personality_tags.length > 4 && (
                          <span className="rounded-full bg-muted text-muted-foreground px-2.5 py-0.5 text-xs font-medium">
                            +{cat.personality_tags.length - 4}
                          </span>
                        )}
                      </div>
                    )}

                    {/* Bio */}
                    {cat.bio && (
                      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                        {cat.bio}
                      </p>
                    )}

                    {/* Meta info */}
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      {cat.location && (
                        <span className="flex items-center gap-1">
                          <span>📍</span>
                          <span>{cat.location}</span>
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <span>{cat.is_indoor ? "🏠" : "🌿"}</span>
                        <span>{cat.is_indoor ? "Interior" : "Exterior"}</span>
                      </span>
                      {cat.is_neutered && (
                        <span className="flex items-center gap-1">
                          <span>✅</span>
                          <span>Castrado</span>
                        </span>
                      )}
                    </div>

                    {/* Divider */}
                    <div className="border-t border-border" />

                    {/* Owner contact section */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <img
                          src={`https://picsum.photos/seed/owner-${cat.id}/100/100`}
                          alt={`Foto de ${cat.owner_name}`}
                          className="w-8 h-8 rounded-full object-cover border-2 border-border"
                        />
                        <div>
                          <p className="text-xs text-muted-foreground">Dueño/a</p>
                          <p className="text-sm font-semibold text-foreground leading-tight">
                            {cat.owner_name}
                          </p>
                        </div>
                      </div>

                      {/* Contact email */}
                      <div className="rounded-xl bg-muted p-3 space-y-2">
                        <p className="text-xs text-muted-foreground font-medium">
                          📧 Contacto
                        </p>
                        {isEmailRevealed ? (
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-foreground font-mono flex-1 truncate">
                              {cat.owner_email}
                            </span>
                            <button
                              onClick={() => copyEmail(match.match_id, cat.owner_email)}
                              className={cn(
                                "shrink-0 text-xs px-2.5 py-1 rounded-lg font-medium transition-all duration-200 active:scale-95",
                                wasCopied
                                  ? "bg-primary/20 text-primary"
                                  : "bg-background text-muted-foreground hover:text-foreground hover:bg-card border border-border",
                              )}
                              aria-label="Copiar email"
                            >
                              {wasCopied ? "✓ Copiado" : "Copiar"}
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => toggleEmail(match.match_id)}
                            className="w-full text-sm text-primary font-medium hover:underline text-left transition-colors"
                          >
                            Mostrar correo electrónico →
                          </button>
                        )}
                      </div>

                      {/* Action button */}
                      <a
                        href={`mailto:${cat.owner_email}?subject=¡Match en PurrMatch! - ${cat.name} y mi gatito&body=Hola ${cat.owner_name},%0A%0AMe alegra que hayamos hecho match en PurrMatch! Me gustaría organizar una cita para nuestros gatos. 🐾%0A%0A¿Cuándo te vendría bien?%0A%0ASaludos`}
                        className={cn(
                          "flex items-center justify-center gap-2 w-full",
                          "bg-primary text-primary-foreground",
                          "rounded-xl px-4 py-2.5 text-sm font-semibold",
                          "hover:opacity-90 active:scale-95 transition-all duration-200",
                        )}
                      >
                        <span>💌</span>
                        <span>Enviar mensaje</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* CTA to keep swiping */}
        {!loading && matches.length > 0 && (
          <div className="mt-14 text-center">
            <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-card border border-border rounded-2xl p-6 shadow-sm">
              <div className="text-4xl">😻</div>
              <div className="text-left">
                <p
                  className="font-bold text-foreground"
                  style={{ fontFamily: "var(--font-bricolage-grotesque)" }}
                >
                  ¿Buscas más matches?
                </p>
                <p className="text-sm text-muted-foreground">
                  Sigue swipeando para encontrar más compañeros felinos.
                </p>
              </div>
              <Link
                href="/swipe"
                className={cn(
                  "shrink-0 inline-flex items-center gap-2",
                  "bg-primary text-primary-foreground",
                  "px-5 py-2.5 rounded-xl text-sm font-semibold",
                  "hover:opacity-90 active:scale-95 transition-all duration-200",
                )}
              >
                <span>✨</span>
                <span>Seguir explorando</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}