"use client";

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

interface CatCardProps {
  cat: Cat;
  onLike?: (catId: number) => void;
  onDislike?: (catId: number) => void;
  showActions?: boolean;
  isMatch?: boolean;
  matchedAt?: string;
  className?: string;
  variant?: "default" | "compact" | "featured";
}

const PERSONALITY_TAG_COLORS: Record<string, string> = {
  juguetón: "bg-primary/20 text-primary border-primary/30",
  juguetona: "bg-primary/20 text-primary border-primary/30",
  cariñoso: "bg-rose-500/20 text-rose-400 border-rose-500/30",
  cariñosa: "bg-rose-500/20 text-rose-400 border-rose-500/30",
  tranquilo: "bg-sky-500/20 text-sky-400 border-sky-500/30",
  tranquila: "bg-sky-500/20 text-sky-400 border-sky-500/30",
  activo: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  activa: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  curioso: "bg-violet-500/20 text-violet-400 border-violet-500/30",
  curiosa: "bg-violet-500/20 text-violet-400 border-violet-500/30",
  dormilón: "bg-indigo-500/20 text-indigo-400 border-indigo-500/30",
  dormilona: "bg-indigo-500/20 text-indigo-400 border-indigo-500/30",
  mimoso: "bg-pink-500/20 text-pink-400 border-pink-500/30",
  mimosa: "bg-pink-500/20 text-pink-400 border-pink-500/30",
  independiente: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  majestuoso: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  majestuosa: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
};

const DEFAULT_TAG_COLOR = "bg-muted text-muted-foreground border-border";

function getTagColor(tag: string): string {
  return PERSONALITY_TAG_COLORS[tag.toLowerCase()] ?? DEFAULT_TAG_COLOR;
}

function formatAge(years: number, months: number): string {
  if (years === 0 && months === 0) return "Recién nacido";
  if (years === 0) return `${months} mes${months !== 1 ? "es" : ""}`;
  if (months === 0) return `${years} año${years !== 1 ? "s" : ""}`;
  return `${years} año${years !== 1 ? "s" : ""} y ${months} mes${months !== 1 ? "es" : ""}`;
}

function formatMatchTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  const hours = Math.floor(mins / 60);
  const days = Math.floor(hours / 24);
  if (days > 0) return `hace ${days} día${days !== 1 ? "s" : ""}`;
  if (hours > 0) return `hace ${hours} hora${hours !== 1 ? "s" : ""}`;
  if (mins > 0) return `hace ${mins} min`;
  return "ahora mismo";
}

function GenderIcon({ gender }: { gender: string }) {
  if (gender === "female") {
    return (
      <span title="Hembra" className="text-rose-400 text-sm font-bold">
        ♀
      </span>
    );
  }
  if (gender === "male") {
    return (
      <span title="Macho" className="text-sky-400 text-sm font-bold">
        ♂
      </span>
    );
  }
  return (
    <span title="Desconocido" className="text-muted-foreground text-sm">
      ⚥
    </span>
  );
}

export default function CatCard({
  cat,
  onLike,
  onDislike,
  showActions = false,
  isMatch = false,
  matchedAt,
  className,
  variant = "default",
}: CatCardProps) {
  const photoSeed = cat.photo_url?.includes("picsum")
    ? cat.photo_url
    : `https://picsum.photos/seed/cat-${cat.id}-${cat.name.toLowerCase()}/400/400`;

  const photoUrl = cat.photo_url || photoSeed;

  if (variant === "compact") {
    return (
      <div
        className={cn(
          "group flex items-center gap-4 rounded-2xl border border-border bg-card p-4",
          "hover:shadow-md hover:scale-[1.01] transition-all duration-200",
          "animate-in fade-in slide-in-from-bottom-2 duration-300",
          className
        )}
      >
        <div className="relative flex-shrink-0">
          <img
            src={photoUrl}
            alt={`Foto de ${cat.name}`}
            className="w-16 h-16 rounded-full object-cover border-2 border-primary/30"
          />
          {isMatch && (
            <span className="absolute -top-1 -right-1 text-base">💕</span>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="font-semibold text-foreground truncate" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              {cat.name}
            </span>
            <GenderIcon gender={cat.gender} />
          </div>
          <p className="text-xs text-muted-foreground truncate">
            {cat.breed} · {formatAge(cat.age_years, cat.age_months)}
          </p>
          {matchedAt && (
            <p className="text-xs text-primary mt-0.5">{formatMatchTime(matchedAt)}</p>
          )}
        </div>
        {cat.personality_tags.slice(0, 1).map((tag) => (
          <span
            key={tag}
            className={cn(
              "hidden sm:inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium border",
              getTagColor(tag)
            )}
          >
            {tag}
          </span>
        ))}
      </div>
    );
  }

  if (variant === "featured") {
    return (
      <div
        className={cn(
          "group relative rounded-3xl overflow-hidden border border-border bg-card",
          "shadow-lg hover:shadow-2xl hover:scale-[1.02] transition-all duration-300",
          "animate-in fade-in slide-in-from-bottom-4 duration-500",
          className
        )}
      >
        <div className="relative h-96 overflow-hidden">
          <img
            src={photoUrl}
            alt={`Foto de ${cat.name}`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

          {isMatch && (
            <div className="absolute top-4 right-4 bg-primary text-primary-foreground rounded-full px-3 py-1 text-xs font-semibold flex items-center gap-1 shadow-lg">
              <span>💕</span> Match
            </div>
          )}

          <div className="absolute top-4 left-4 flex gap-2">
            {cat.is_indoor && (
              <span className="bg-background/80 backdrop-blur-sm text-foreground rounded-full px-2.5 py-1 text-xs font-medium border border-border">
                🏠 Interior
              </span>
            )}
            {cat.is_neutered && (
              <span className="bg-background/80 backdrop-blur-sm text-foreground rounded-full px-2.5 py-1 text-xs font-medium border border-border">
                ✅ Esterilizado
              </span>
            )}
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-6">
            <div className="flex items-end justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h2 className="text-3xl font-bold text-foreground" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    {cat.name}
                  </h2>
                  <GenderIcon gender={cat.gender} />
                </div>
                <p className="text-muted-foreground text-sm">
                  {cat.breed} · {formatAge(cat.age_years, cat.age_months)}
                </p>
                {cat.location && (
                  <p className="text-muted-foreground text-xs mt-0.5 flex items-center gap-1">
                    <span>📍</span> {cat.location}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-4">
          {cat.bio && (
            <p className="text-foreground text-sm leading-relaxed line-clamp-3">
              {cat.bio}
            </p>
          )}

          {cat.personality_tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {cat.personality_tags.map((tag) => (
                <span
                  key={tag}
                  className={cn(
                    "rounded-full px-3 py-1 text-xs font-medium border",
                    getTagColor(tag)
                  )}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {showActions && (
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => onDislike?.(cat.id)}
                className={cn(
                  "flex-1 flex items-center justify-center gap-2 rounded-xl py-3 px-4",
                  "border border-border bg-muted text-foreground font-medium text-sm",
                  "hover:bg-muted/80 active:scale-95 transition-all duration-150"
                )}
                aria-label={`No me interesa ${cat.name}`}
              >
                <span className="text-lg">👎</span>
                <span>Pasar</span>
              </button>
              <button
                onClick={() => onLike?.(cat.id)}
                className={cn(
                  "flex-1 flex items-center justify-center gap-2 rounded-xl py-3 px-4",
                  "bg-primary text-primary-foreground font-medium text-sm",
                  "hover:opacity-90 active:scale-95 transition-all duration-150 shadow-md"
                )}
                aria-label={`Me gusta ${cat.name}`}
              >
                <span className="text-lg">❤️</span>
                <span>Me gusta</span>
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // default variant
  return (
    <div
      className={cn(
        "group relative rounded-2xl border border-border bg-card overflow-hidden",
        "shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-200",
        "animate-in fade-in slide-in-from-bottom-4 duration-500",
        className
      )}
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={photoUrl}
          alt={`Foto de ${cat.name}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />

        {isMatch && (
          <div className="absolute top-3 right-3 bg-primary text-primary-foreground rounded-full px-2.5 py-0.5 text-xs font-semibold flex items-center gap-1 shadow">
            <span>💕</span> Match
          </div>
        )}

        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {cat.is_indoor && (
            <span className="bg-background/80 backdrop-blur-sm text-foreground rounded-full px-2 py-0.5 text-xs font-medium border border-border/50">
              🏠 Interior
            </span>
          )}
          {cat.is_neutered && (
            <span className="bg-background/80 backdrop-blur-sm text-foreground rounded-full px-2 py-0.5 text-xs font-medium border border-border/50">
              ✅ Castrado
            </span>
          )}
        </div>

        <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
          <div>
            <div className="flex items-center gap-1.5">
              <h3
                className="text-xl font-bold text-foreground drop-shadow"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {cat.name}
              </h3>
              <GenderIcon gender={cat.gender} />
            </div>
            <p className="text-muted-foreground text-xs">
              {formatAge(cat.age_years, cat.age_months)}
            </p>
          </div>
          {matchedAt && (
            <span className="text-primary text-xs font-medium">
              {formatMatchTime(matchedAt)}
            </span>
          )}
        </div>
      </div>

      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground font-medium">
            {cat.breed}
          </span>
          {cat.location && (
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <span>📍</span>
              <span className="truncate max-w-[120px]">{cat.location}</span>
            </span>
          )}
        </div>

        {cat.bio && (
          <p className="text-sm text-foreground leading-relaxed line-clamp-2">
            {cat.bio}
          </p>
        )}

        {cat.personality_tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {cat.personality_tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className={cn(
                  "rounded-full px-2.5 py-0.5 text-xs font-medium border",
                  getTagColor(tag)
                )}
              >
                {tag}
              </span>
            ))}
            {cat.personality_tags.length > 4 && (
              <span className="rounded-full px-2.5 py-0.5 text-xs font-medium border bg-muted text-muted-foreground border-border">
                +{cat.personality_tags.length - 4}
              </span>
            )}
          </div>
        )}

        {showActions && (
          <div className="flex gap-2 pt-1">
            <button
              onClick={() => onDislike?.(cat.id)}
              className={cn(
                "flex-1 flex items-center justify-center gap-1.5 rounded-lg py-2 px-3",
                "border border-border bg-muted text-foreground font-medium text-xs",
                "hover:bg-muted/80 active:scale-95 transition-all duration-150"
              )}
              aria-label={`No me interesa ${cat.name}`}
            >
              <span>👎</span>
              <span>Pasar</span>
            </button>
            <button
              onClick={() => onLike?.(cat.id)}
              className={cn(
                "flex-1 flex items-center justify-center gap-1.5 rounded-lg py-2 px-3",
                "bg-primary text-primary-foreground font-medium text-xs",
                "hover:opacity-90 active:scale-95 transition-all duration-150 shadow-sm"
              )}
              aria-label={`Me gusta ${cat.name}`}
            >
              <span>❤️</span>
              <span>Me gusta</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}