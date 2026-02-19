"use client";

import { useState, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";

interface CatProfile {
  id: number;
  name: string;
  breed: string;
  age_years: number;
  age_months?: number;
  gender: string;
  bio: string;
  photo_url: string;
  location: string;
  is_indoor: boolean;
  is_neutered: boolean;
  personality_tags: string[];
  owner_name: string;
}

const MOCK_CATS: CatProfile[] = [
  {
    id: 1,
    name: "Luna",
    breed: "Siamés",
    age_years: 2,
    age_months: 6,
    gender: "female",
    bio: "Me encanta el sol de la tarde y las latas de atún premium 🐟. Busco a alguien con quien ronronear bajo las estrellas.",
    photo_url: "https://picsum.photos/seed/cat-luna/600/800",
    location: "Ciudad de México, MX",
    is_indoor: true,
    is_neutered: true,
    personality_tags: ["cariñosa", "juguetona", "curiosa", "dormilona"],
    owner_name: "María García",
  },
  {
    id: 2,
    name: "Mochi",
    breed: "Ragdoll",
    age_years: 3,
    gender: "male",
    bio: "Campeón mundial de las siestas 🏆. Amante de las ventanas soleadas y los rascadores de lujo. Busco compañera de aventuras.",
    photo_url: "https://picsum.photos/seed/cat-mochi/600/800",
    location: "Guadalajara, MX",
    is_indoor: true,
    is_neutered: true,
    personality_tags: ["tranquilo", "cariñoso", "perezoso", "mimoso"],
    owner_name: "Carlos López",
  },
  {
    id: 3,
    name: "Nala",
    breed: "Bengalí",
    age_years: 1,
    age_months: 8,
    gender: "female",
    bio: "Energía al 200% todo el día 🚀. Experta en parkour felino y cazadora de plumas. ¿Puedes seguir mi ritmo?",
    photo_url: "https://picsum.photos/seed/cat-nala/600/800",
    location: "Monterrey, MX",
    is_indoor: false,
    is_neutered: true,
    personality_tags: ["activa", "aventurera", "traviesa", "inteligente"],
    owner_name: "Ana Martínez",
  },
  {
    id: 4,
    name: "Simba",
    breed: "Maine Coon",
    age_years: 4,
    gender: "male",
    bio: "El rey de la casa (y lo sabe 👑). Tengo el pelaje más esponjoso del vecindario. Fan de los masajes y las meriendas.",
    photo_url: "https://picsum.photos/seed/cat-simba/600/800",
    location: "Puebla, MX",
    is_indoor: true,
    is_neutered: false,
    personality_tags: ["majestuoso", "noble", "sociable", "glotón"],
    owner_name: "Diego Hernández",
  },
  {
    id: 5,
    name: "Cleo",
    breed: "Persa",
    age_years: 5,
    gender: "female",
    bio: "Princesa egipcia reencarnada 🐾. Adoro las sesiones de fotos y los treats gourmet. Busco a alguien que aprecie mi elegancia.",
    photo_url: "https://picsum.photos/seed/cat-cleo/600/800",
    location: "Cancún, MX",
    is_indoor: true,
    is_neutered: true,
    personality_tags: ["elegante", "selectiva", "cariñosa", "fotogénica"],
    owner_name: "Isabella Rodríguez",
  },
];

type SwipeDirection = "left" | "right" | null;

function CatCard({
  cat,
  isTop,
  swipeDirection,
  onSwipeComplete,
}: {
  cat: CatProfile;
  isTop: boolean;
  swipeDirection: SwipeDirection;
  onSwipeComplete: () => void;
}) {
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [startX, setStartX] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);

  const ageLabel =
    cat.age_years > 0
      ? `${cat.age_years} año${cat.age_years !== 1 ? "s" : ""}${
          cat.age_months ? ` y ${cat.age_months} meses` : ""
        }`
      : `${cat.age_months} meses`;

  const genderIcon = cat.gender === "female" ? "♀" : cat.gender === "male" ? "♂" : "⚧";
  const genderColor =
    cat.gender === "female"
      ? "text-pink-400"
      : cat.gender === "male"
      ? "text-blue-400"
      : "text-primary";

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!isTop) return;
    setIsDragging(true);
    setStartX(e.clientX);
  };

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isDragging) return;
      setDragOffset(e.clientX - startX);
    },
    [isDragging, startX]
  );

  const handleMouseUp = useCallback(() => {
    if (!isDragging) return;
    setIsDragging(false);
    setDragOffset(0);
  }, [isDragging]);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp]);

  useEffect(() => {
    if (swipeDirection) {
      const timer = setTimeout(onSwipeComplete, 400);
      return () => clearTimeout(timer);
    }
  }, [swipeDirection, onSwipeComplete]);

  const rotationDeg = isDragging ? dragOffset * 0.08 : 0;
  const swipeTranslate =
    swipeDirection === "right"
      ? "translate-x-[150%] rotate-12"
      : swipeDirection === "left"
      ? "-translate-x-[150%] -rotate-12"
      : "";

  const likeOpacity = isDragging && dragOffset > 20 ? Math.min(dragOffset / 100, 1) : 0;
  const nopeOpacity = isDragging && dragOffset < -20 ? Math.min(-dragOffset / 100, 1) : 0;

  return (
    <div
      className={cn(
        "absolute inset-0 select-none",
        isTop ? "cursor-grab active:cursor-grabbing z-10" : "z-0",
        swipeDirection ? "transition-transform duration-400 ease-out" : isDragging ? "" : "transition-transform duration-200",
        swipeTranslate
      )}
      style={
        isTop
          ? {
              transform: `translateX(${swipeDirection ? 0 : dragOffset}px) rotate(${rotationDeg}deg)`,
            }
          : {
              transform: "scale(0.96) translateY(12px)",
              opacity: 0.7,
            }
      }
      onMouseDown={handleMouseDown}
    >
      <div className="relative h-full rounded-3xl overflow-hidden border border-border bg-card shadow-2xl">
        {/* Cat Image */}
        <div className="absolute inset-0">
          {!imageLoaded && (
            <div className="absolute inset-0 bg-muted animate-pulse" />
          )}
          <img
            src={cat.photo_url}
            alt={`Foto de ${cat.name}, ${cat.breed}`}
            className={cn(
              "w-full h-full object-cover transition-opacity duration-500",
              imageLoaded ? "opacity-100" : "opacity-0"
            )}
            onLoad={() => setImageLoaded(true)}
            draggable={false}
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
        </div>

        {/* LIKE / NOPE badges */}
        {isTop && (
          <>
            <div
              className="absolute top-10 left-8 z-20 border-4 border-green-400 rounded-xl px-4 py-2 rotate-[-20deg] transition-opacity duration-150"
              style={{ opacity: likeOpacity }}
            >
              <span className="text-green-400 font-bold text-3xl tracking-widest uppercase">
                ¡Sí! 💚
              </span>
            </div>
            <div
              className="absolute top-10 right-8 z-20 border-4 border-red-400 rounded-xl px-4 py-2 rotate-[20deg] transition-opacity duration-150"
              style={{ opacity: nopeOpacity }}
            >
              <span className="text-red-400 font-bold text-3xl tracking-widest uppercase">
                Nope 💔
              </span>
            </div>
          </>
        )}

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
          {/* Name & Age */}
          <div className="flex items-end gap-3 mb-2">
            <h2 className="font-display text-4xl font-bold text-white leading-none">
              {cat.name}
            </h2>
            <span className={cn("text-2xl font-bold mb-0.5", genderColor)}>
              {genderIcon}
            </span>
            <span className="text-white/80 text-xl font-medium mb-0.5">{ageLabel}</span>
          </div>

          {/* Breed & Location */}
          <div className="flex items-center gap-3 mb-3">
            <span className="text-white/70 text-sm font-medium">{cat.breed}</span>
            {cat.location && (
              <>
                <span className="text-white/40">·</span>
                <span className="flex items-center gap-1 text-white/70 text-sm">
                  <svg
                    className="w-3.5 h-3.5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {cat.location}
                </span>
              </>
            )}
          </div>

          {/* Bio */}
          {cat.bio && (
            <p className="text-white/80 text-sm leading-relaxed mb-4 line-clamp-2">
              {cat.bio}
            </p>
          )}

          {/* Personality Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {cat.is_indoor && (
              <span className="rounded-full px-2.5 py-0.5 text-xs font-medium bg-white/15 text-white/90 backdrop-blur-sm">
                🏠 Interior
              </span>
            )}
            {cat.is_neutered && (
              <span className="rounded-full px-2.5 py-0.5 text-xs font-medium bg-white/15 text-white/90 backdrop-blur-sm">
                ✅ Esterilizado/a
              </span>
            )}
            {cat.personality_tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-full px-2.5 py-0.5 text-xs font-medium bg-primary/60 text-white backdrop-blur-sm capitalize"
              >
                {tag}
              </span>
            ))}
            {cat.personality_tags.length > 3 && (
              <span className="rounded-full px-2.5 py-0.5 text-xs font-medium bg-white/15 text-white/70 backdrop-blur-sm">
                +{cat.personality_tags.length - 3}
              </span>
            )}
          </div>

          {/* Owner */}
          <div className="flex items-center gap-2">
            <img
              src={`https://picsum.photos/seed/owner-${cat.owner_name}/32/32`}
              alt={`Avatar de ${cat.owner_name}`}
              className="w-6 h-6 rounded-full object-cover border border-white/30"
            />
            <span className="text-white/50 text-xs">
              Dueño/a: {cat.owner_name}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DiscoverPage() {
  const [cats, setCats] = useState<CatProfile[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [swipeDirection, setSwipeDirection] = useState<SwipeDirection>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [matchedCat, setMatchedCat] = useState<CatProfile | null>(null);
  const [likeCount, setLikeCount] = useState(0);
  const [nopeCount, setNopeCount] = useState(0);

  useEffect(() => {
    const fetchCats = async () => {
      setIsLoading(true);
      try {
        const response = await fetch("http://localhost:8000/cats");
        if (response.ok) {
          const data = await response.json();
          if (data && data.length > 0) {
            setCats(data);
          } else {
            setCats(MOCK_CATS);
          }
        } else {
          setCats(MOCK_CATS);
        }
      } catch {
        setCats(MOCK_CATS);
      } finally {
        setTimeout(() => setIsLoading(false), 600);
      }
    };
    fetchCats();
  }, []);

  const currentCat = cats[currentIndex];
  const nextCat = cats[currentIndex + 1];
  const hasMore = currentIndex < cats.length;
  const isDone = currentIndex >= cats.length;

  const handleSwipe = useCallback(
    async (direction: "left" | "right") => {
      if (!currentCat || swipeDirection) return;

      setSwipeDirection(direction);

      if (direction === "right") {
        setLikeCount((c) => c + 1);
        // 30% chance of match for demo
        if (Math.random() < 0.3) {
          setTimeout(() => setMatchedCat(currentCat), 500);
        }
        try {
          await fetch("http://localhost:8000/swipes", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              swiper_id: 1,
              swiped_id: currentCat.id,
              liked: true,
            }),
          });
        } catch {
          // Silent fail — demo mode
        }
      } else {
        setNopeCount((c) => c + 1);
        try {
          await fetch("http://localhost:8000/swipes", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              swiper_id: 1,
              swiped_id: currentCat.id,
              liked: false,
            }),
          });
        } catch {
          // Silent fail — demo mode
        }
      }
    },
    [currentCat, swipeDirection]
  );

  const handleSwipeComplete = useCallback(() => {
    setSwipeDirection(null);
    setCurrentIndex((i) => i + 1);
  }, []);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") handleSwipe("left");
      if (e.key === "ArrowRight") handleSwipe("right");
    },
    [handleSwipe]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-6">
        <div className="relative">
          <div className="w-20 h-20 rounded-full bg-primary/20 animate-ping absolute inset-0" />
          <div className="w-20 h-20 rounded-full bg-primary/30 flex items-center justify-center text-4xl relative">
            🐱
          </div>
        </div>
        <div className="text-center space-y-2">
          <p className="text-foreground font-semibold text-lg">
            Buscando gatitos cercanos...
          </p>
          <p className="text-muted-foreground text-sm">
            Preparando los perfiles más adorables
          </p>
        </div>
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-primary animate-bounce"
              style={{ animationDelay: `${i * 150}ms` }}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col animate-in fade-in duration-500">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🐾</span>
            <span
              className="font-display text-xl font-bold text-foreground"
              style={{ fontFamily: "var(--font-bricolage-grotesque)" }}
            >
              PurrMatch
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-1">
            {[
              { href: "/discover", label: "Descubrir", icon: "🔥" },
              { href: "/matches", label: "Matches", icon: "💌" },
              { href: "/profile", label: "Mi Gatito", icon: "🐱" },
            ].map(({ href, label, icon }) => (
              <a
                key={href}
                href={href}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                  href === "/discover"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                )}
              >
                <span>{icon}</span>
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <span className="text-green-400">💚</span>
                <span className="font-medium text-foreground">{likeCount}</span>
              </span>
              <span className="text-border">·</span>
              <span className="flex items-center gap-1">
                <span>💔</span>
                <span className="font-medium text-foreground">{nopeCount}</span>
              </span>
            </div>
            <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-primary">
              <img
                src="https://picsum.photos/seed/my-cat/32/32"
                alt="Mi perfil"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-8 gap-8">
        {isDone ? (
          /* Empty state */
          <div className="text-center space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-sm mx-auto">
            <div className="text-8xl">😿</div>
            <div className="space-y-2">
              <h2
                className="text-3xl font-bold text-foreground"
                style={{ fontFamily: "var(--font-bricolage-grotesque)" }}
              >
                ¡Se acabaron!
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Has visto todos los gatitos disponibles por ahora. Vuelve más
                tarde o comparte la app para que haya más opciones.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <button
                onClick={() => {
                  setCurrentIndex(0);
                  setSwipeDirection(null);
                }}
                className="w-full rounded-lg px-6 py-3 font-medium bg-primary text-primary-foreground hover:opacity-90 active:scale-95 transition-all"
              >
                🔄 Ver de nuevo
              </button>
              <a
                href="/profile/new"
                className="w-full rounded-lg px-6 py-3 font-medium border border-border text-foreground hover:bg-muted active:scale-95 transition-all text-center"
              >
                ➕ Agregar mi gatito
              </a>
            </div>
            <div className="rounded-2xl border border-border bg-card p-4 text-left">
              <p className="text-sm text-muted-foreground mb-2">Tu sesión:</p>
              <div className="flex justify-around">
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">{likeCount}</div>
                  <div className="text-xs text-muted-foreground">Likes 💚</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">{nopeCount}</div>
                  <div className="text-xs text-muted-foreground">Nopes 💔</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">
                    {likeCount + nopeCount > 0
                      ? Math.round((likeCount / (likeCount + nopeCount)) * 100)
                      : 0}
                    %
                  </div>
                  <div className="text-xs text-muted-foreground">Match rate</div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Card Stack */}
            <div className="relative w-full max-w-sm mx-auto" style={{ height: "560px" }}>
              {nextCat && (
                <CatCard
                  key={`next-${nextCat.id}`}
                  cat={nextCat}
                  isTop={false}
                  swipeDirection={null}
                  onSwipeComplete={() => {}}
                />
              )}
              {currentCat && (
                <CatCard
                  key={`top-${currentCat.id}`}
                  cat={currentCat}
                  isTop={true}
                  swipeDirection={swipeDirection}
                  onSwipeComplete={handleSwipeComplete}
                />
              )}
            </div>

            {/* Progress indicator */}
            <div className="flex items-center gap-2">
              {cats.slice(0, Math.min(cats.length, 7)).map((_, i) => (
                <div
                  key={i}
                  className={cn(
                    "rounded-full transition-all duration-300",
                    i < currentIndex
                      ? "w-2 h-2 bg-primary/30"
                      : i === currentIndex
                      ? "w-3 h-3 bg-primary"
                      : "w-2 h-2 bg-muted"
                  )}
                />
              ))}
              {cats.length > 7 && (
                <span className="text-xs text-muted-foreground">
                  +{cats.length - 7}
                </span>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-4">
              {/* Nope */}
              <button
                onClick={() => handleSwipe("left")}
                disabled={!!swipeDirection}
                aria-label="No me gusta"
                className={cn(
                  "w-16 h-16 rounded-full border-2 border-border bg-card flex items-center justify-center text-2xl",
                  "hover:border-red-400 hover:bg-red-400/10 hover:scale-110",
                  "active:scale-95 transition-all duration-200 shadow-lg",
                  "disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                )}
              >
                ✕
              </button>

              {/* Super Like */}
              <button
                onClick={() => handleSwipe("right")}
                disabled={!!swipeDirection}
                aria-label="Super like"
                className={cn(
                  "w-12 h-12 rounded-full border-2 border-blue-400/50 bg-blue-400/10 flex items-center justify-center text-xl",
                  "hover:border-blue-400 hover:bg-blue-400/20 hover:scale-110",
                  "active:scale-95 transition-all duration-200 shadow-md",
                  "disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                )}
              >
                ⭐
              </button>

              {/* Like */}
              <button
                onClick={() => handleSwipe("right")}
                disabled={!!swipeDirection}
                aria-label="Me gusta"
                className={cn(
                  "w-16 h-16 rounded-full border-2 border-border bg-card flex items-center justify-center text-2xl",
                  "hover:border-green-400 hover:bg-green-400/10 hover:scale-110",
                  "active:scale-95 transition-all duration-200 shadow-lg",
                  "disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                )}
              >
                💚
              </button>
            </div>

            {/* Keyboard hint */}
            <p className="text-xs text-muted-foreground hidden md:block">
              Usa las teclas{" "}
              <kbd className="px-1.5 py-0.5 rounded border border-border bg-muted text-xs font-mono">
                ←
              </kbd>{" "}
              y{" "}
              <kbd className="px-1.5 py-0.5 rounded border border-border bg-muted text-xs font-mono">
                →
              </kbd>{" "}
              para navegar
            </p>
          </>
        )}
      </main>

      {/* Match Modal */}
      {matchedCat && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-300"
          onClick={() => setMatchedCat(null)}
        >
          <div
            className="bg-card border border-border rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl animate-in zoom-in-95 slide-in-from-bottom-4 duration-400"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-6xl mb-4 animate-bounce">🎉</div>
            <h2
              className="text-3xl font-bold text-foreground mb-2"
              style={{ fontFamily: "var(--font-bricolage-grotesque)" }}
            >
              ¡Es un Match!
            </h2>
            <p className="text-muted-foreground mb-6">
              ¡A ti y a{" "}
              <span className="font-semibold text-foreground">{matchedCat.name}</span>{" "}
              les gustaron mutuamente! 🐾
            </p>
            <div className="flex justify-center gap-4 mb-8">
              <div className="relative">
                <img
                  src="https://picsum.photos/seed/my-cat/80/80"
                  alt="Mi gatito"
                  className="w-20 h-20 rounded-full object-cover border-4 border-primary shadow-lg"
                />
                <span className="absolute -bottom-1 -right-1 text-xl">💖</span>
              </div>
              <div className="relative">
                <img
                  src={matchedCat.photo_url}
                  alt={`Foto de ${matchedCat.name}`}
                  className="w-20 h-20 rounded-full object-cover border-4 border-primary shadow-lg"
                />
                <span className="absolute -bottom-1 -left-1 text-xl">💖</span>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <a
                href="/matches"
                className="w-full rounded-lg px-6 py-3 font-medium bg-primary text-primary-foreground hover:opacity-90 active:scale-95 transition-all"
              >
                💌 Enviar mensaje
              </a>
              <button
                onClick={() => setMatchedCat(null)}
                className="w-full rounded-lg px-6 py-3 font-medium border border-border text-muted-foreground hover:text-foreground hover:bg-muted active:scale-95 transition-all"
              >
                Seguir explorando
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Nav (mobile) */}
      <nav className="md:hidden sticky bottom-0 border-t border-border bg-background/90 backdrop-blur-md">
        <div className="flex items-center justify-around px-4 py-2">
          {[
            { href: "/discover", label: "Descubrir", icon: "🔥" },
            { href: "/matches", label: "Matches", icon: "💌" },
            { href: "/profile", label: "Perfil", icon: "🐱" },
          ].map(({ href, label, icon }) => (
            <a
              key={href}
              href={href}
              className={cn(
                "flex flex-col items-center gap-0.5 px-4 py-1 rounded-lg text-xs font-medium transition-colors",
                href === "/discover"
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <span className="text-xl">{icon}</span>
              {label}
            </a>
          ))}
        </div>
      </nav>
    </div>
  );
}