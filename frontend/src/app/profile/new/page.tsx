"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

const PERSONALITY_TAGS = [
  { id: "juguetón", label: "🎾 Juguetón", emoji: "🎾" },
  { id: "dormilón", label: "😴 Dormilón", emoji: "😴" },
  { id: "cariñoso", label: "🤗 Cariñoso", emoji: "🤗" },
  { id: "independiente", label: "😎 Independiente", emoji: "😎" },
  { id: "curioso", label: "🔍 Curioso", emoji: "🔍" },
  { id: "travieso", label: "😈 Travieso", emoji: "😈" },
  { id: "tranquilo", label: "🧘 Tranquilo", emoji: "🧘" },
  { id: "sociable", label: "🐾 Sociable", emoji: "🐾" },
  { id: "tímido", label: "🙈 Tímido", emoji: "🙈" },
  { id: "activo", label: "⚡ Activo", emoji: "⚡" },
  { id: "glotón", label: "🍽️ Glotón", emoji: "🍽️" },
  { id: "vocal", label: "🎵 Vocal", emoji: "🎵" },
];

const CAT_BREEDS = [
  "Siamés", "Persa", "Maine Coon", "Bengalí", "Ragdoll",
  "Abisinio", "Birmano", "Sphynx", "Scottich Fold", "British Shorthair",
  "Ruso Azul", "Noruego del Bosque", "Angora Turco", "Burmés",
  "Americano de Pelo Corto", "Doméstico de Pelo Corto", "Doméstico de Pelo Largo", "Otro",
];

interface FormData {
  name: string;
  breed: string;
  age_years: string;
  age_months: string;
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

interface FormErrors {
  [key: string]: string;
}

export default function NewCatProfilePage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [photoPreviewError, setPhotoPreviewError] = useState(false);

  const [formData, setFormData] = useState<FormData>({
    name: "",
    breed: "",
    age_years: "",
    age_months: "",
    gender: "",
    bio: "",
    photo_url: "",
    location: "",
    is_indoor: true,
    is_neutered: false,
    personality_tags: [],
    owner_name: "",
    owner_email: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const toggleTag = (tagId: string) => {
    setFormData((prev) => {
      const tags = prev.personality_tags.includes(tagId)
        ? prev.personality_tags.filter((t) => t !== tagId)
        : prev.personality_tags.length < 10
        ? [...prev.personality_tags, tagId]
        : prev.personality_tags;
      return { ...prev, personality_tags: tags };
    });
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = "El nombre es obligatorio";
    if (!formData.breed) newErrors.breed = "La raza es obligatoria";
    if (!formData.gender) newErrors.gender = "El género es obligatorio";
    if (!formData.owner_name.trim()) newErrors.owner_name = "Tu nombre es obligatorio";
    if (!formData.owner_email.trim()) {
      newErrors.owner_email = "El correo es obligatorio";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.owner_email)) {
      newErrors.owner_email = "Correo electrónico inválido";
    }
    if (formData.age_years && parseInt(formData.age_years) > 30) {
      newErrors.age_years = "La edad máxima es 30 años";
    }
    if (formData.bio && formData.bio.length > 500) {
      newErrors.bio = "La bio no puede superar 500 caracteres";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const payload = {
        name: formData.name.trim(),
        breed: formData.breed,
        age_years: formData.age_years ? parseInt(formData.age_years) : null,
        age_months: formData.age_months ? parseInt(formData.age_months) : null,
        gender: formData.gender,
        bio: formData.bio.trim() || null,
        photo_url: formData.photo_url.trim() || null,
        location: formData.location.trim() || null,
        is_indoor: formData.is_indoor,
        is_neutered: formData.is_neutered,
        personality_tags: formData.personality_tags,
        owner_name: formData.owner_name.trim(),
        owner_email: formData.owner_email.trim().toLowerCase(),
      };

      const response = await fetch("http://localhost:8000/cats/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.detail || "Error al crear el perfil");
      }

      setSubmitSuccess(true);
      setTimeout(() => router.push("/discover"), 2000);
    } catch (err) {
      setErrors({ submit: err instanceof Error ? err.message : "Error inesperado" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const photoUrl = formData.photo_url.trim() || `https://picsum.photos/seed/${formData.name || "cat"}/400/400`;

  if (submitSuccess) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <div className="text-center animate-in fade-in zoom-in duration-500">
          <div className="text-8xl mb-6">🐱💕</div>
          <h2 className="text-3xl font-bold text-foreground mb-3" style={{ fontFamily: "var(--font-bricolage-grotesque)" }}>
            ¡Perfil Creado!
          </h2>
          <p className="text-muted-foreground text-lg">
            Tu gatito está listo para encontrar el amor...
          </p>
          <div className="mt-6 flex justify-center">
            <div className="h-1.5 w-48 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full animate-pulse" style={{ width: "70%" }} />
            </div>
          </div>
          <p className="text-muted-foreground text-sm mt-3">Redirigiendo al descubrimiento...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background" style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}>
      {/* Hero Header */}
      <div className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://picsum.photos/seed/cat-profile-hero/1200/300"
            alt="Fondo decorativo de gatos"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-3xl mx-auto px-6 py-12 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm text-muted-foreground mb-6">
            <span>🐾</span>
            <span>Nuevo Perfil</span>
          </div>
          <h1
            className="text-4xl md:text-5xl font-bold text-foreground mb-4"
            style={{ fontFamily: "var(--font-bricolage-grotesque)" }}
          >
            Crea el Perfil de tu <span className="text-primary">Gatito</span> 🐱
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Completa el perfil de tu felino y ayúdalo a encontrar su pareja purrfecta.
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-3xl mx-auto px-6 py-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <form onSubmit={handleSubmit} className="space-y-8">

          {/* Photo Preview + URL */}
          <div className="rounded-2xl border border-border bg-card shadow-sm p-6">
            <h2 className="text-lg font-semibold text-foreground mb-5" style={{ fontFamily: "var(--font-bricolage-grotesque)" }}>
              📸 Foto del Perfil
            </h2>
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              <div className="shrink-0">
                <div className="w-32 h-32 rounded-2xl border-2 border-border overflow-hidden bg-muted">
                  {!photoPreviewError ? (
                    <img
                      src={photoUrl}
                      alt="Vista previa del gato"
                      className="w-full h-full object-cover transition-all duration-300"
                      onError={() => setPhotoPreviewError(true)}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-4xl">
                      🐱
                    </div>
                  )}
                </div>
                <p className="text-xs text-muted-foreground text-center mt-2">Vista previa</p>
              </div>
              <div className="flex-1 w-full">
                <label className="block text-sm font-medium text-foreground mb-2">
                  URL de la Foto
                </label>
                <input
                  type="url"
                  name="photo_url"
                  value={formData.photo_url}
                  onChange={(e) => {
                    handleChange(e);
                    setPhotoPreviewError(false);
                  }}
                  placeholder="https://ejemplo.com/mi-gato.jpg"
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                />
                <p className="text-xs text-muted-foreground mt-2">
                  Pega la URL de una foto de tu gato. Si no tienes, usaremos una imagen de ejemplo.
                </p>
              </div>
            </div>
          </div>

          {/* Cat Info */}
          <div className="rounded-2xl border border-border bg-card shadow-sm p-6">
            <h2 className="text-lg font-semibold text-foreground mb-5" style={{ fontFamily: "var(--font-bricolage-grotesque)" }}>
              🐾 Información del Gatito
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Name */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-foreground mb-2">
                  Nombre <span className="text-primary">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="¿Cómo se llama tu gato?"
                  maxLength={100}
                  className={cn(
                    "w-full rounded-lg border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all",
                    errors.name ? "border-red-500/70" : "border-border"
                  )}
                />
                {errors.name && <p className="text-xs mt-1.5" style={{ color: "hsl(var(--destructive, 0 84% 60%))" }}>{errors.name}</p>}
              </div>

              {/* Breed */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Raza <span className="text-primary">*</span>
                </label>
                <select
                  name="breed"
                  value={formData.breed}
                  onChange={handleChange}
                  className={cn(
                    "w-full rounded-lg border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all appearance-none cursor-pointer",
                    errors.breed ? "border-red-500/70" : "border-border",
                    !formData.breed && "text-muted-foreground"
                  )}
                >
                  <option value="" disabled>Selecciona una raza</option>
                  {CAT_BREEDS.map((breed) => (
                    <option key={breed} value={breed}>{breed}</option>
                  ))}
                </select>
                {errors.breed && <p className="text-xs mt-1.5 text-red-400">{errors.breed}</p>}
              </div>

              {/* Gender */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Género <span className="text-primary">*</span>
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { value: "female", label: "♀️ Hembra" },
                    { value: "male", label: "♂️ Macho" },
                    { value: "unknown", label: "❓ N/A" },
                  ].map(({ value, label }) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => {
                        setFormData((prev) => ({ ...prev, gender: value }));
                        if (errors.gender) setErrors((prev) => ({ ...prev, gender: "" }));
                      }}
                      className={cn(
                        "rounded-lg border px-2 py-2 text-xs font-medium transition-all active:scale-95",
                        formData.gender === value
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background text-foreground hover:border-primary/50"
                      )}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                {errors.gender && <p className="text-xs mt-1.5 text-red-400">{errors.gender}</p>}
              </div>

              {/* Age */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Años de Edad</label>
                <input
                  type="number"
                  name="age_years"
                  value={formData.age_years}
                  onChange={handleChange}
                  placeholder="0"
                  min={0}
                  max={30}
                  className={cn(
                    "w-full rounded-lg border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all",
                    errors.age_years ? "border-red-500/70" : "border-border"
                  )}
                />
                {errors.age_years && <p className="text-xs mt-1.5 text-red-400">{errors.age_years}</p>}
              </div>

              {/* Age months */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Meses Adicionales</label>
                <input
                  type="number"
                  name="age_months"
                  value={formData.age_months}
                  onChange={handleChange}
                  placeholder="0"
                  min={0}
                  max={11}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                />
              </div>

              {/* Location */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-foreground mb-2">📍 Ubicación</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Ciudad de México, MX"
                  maxLength={200}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                />
              </div>

              {/* Bio */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-foreground mb-2">
                  Bio
                  <span className="text-muted-foreground font-normal ml-2 text-xs">
                    ({formData.bio.length}/500)
                  </span>
                </label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  placeholder="Cuéntanos sobre tu gato... ¿Qué le gusta? ¿Qué busca en una pareja? 🐟"
                  maxLength={500}
                  rows={4}
                  className={cn(
                    "w-full rounded-lg border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none",
                    errors.bio ? "border-red-500/70" : "border-border"
                  )}
                />
                {errors.bio && <p className="text-xs mt-1.5 text-red-400">{errors.bio}</p>}
              </div>

              {/* Toggles */}
              <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { name: "is_indoor", label: "🏠 Gato de Interior", desc: "Vive principalmente en casa" },
                  { name: "is_neutered", label: "✂️ Esterilizado/a", desc: "Ha sido esterilizado/a" },
                ].map(({ name, label, desc }) => (
                  <label
                    key={name}
                    className="flex items-start gap-3 rounded-xl border border-border bg-muted/30 p-4 cursor-pointer hover:border-primary/40 transition-all group"
                  >
                    <div className="relative mt-0.5">
                      <input
                        type="checkbox"
                        name={name}
                        checked={formData[name as keyof FormData] as boolean}
                        onChange={handleChange}
                        className="sr-only"
                      />
                      <div
                        className={cn(
                          "w-5 h-5 rounded border-2 transition-all flex items-center justify-center",
                          formData[name as keyof FormData]
                            ? "bg-primary border-primary"
                            : "border-border bg-background group-hover:border-primary/60"
                        )}
                      >
                        {formData[name as keyof FormData] && (
                          <svg className="w-3 h-3 text-primary-foreground" fill="currentColor" viewBox="0 0 12 12">
                            <path d="M10 3L5 8.5 2 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                          </svg>
                        )}
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{label}</p>
                      <p className="text-xs text-muted-foreground">{desc}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Personality Tags */}
          <div className="rounded-2xl border border-border bg-card shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-lg font-semibold text-foreground" style={{ fontFamily: "var(--font-bricolage-grotesque)" }}>
                ✨ Personalidad
              </h2>
              <span className="rounded-full border border-border bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                {formData.personality_tags.length}/10
              </span>
            </div>
            <p className="text-sm text-muted-foreground mb-5">
              Selecciona las etiquetas que mejor describen a tu gatito (máximo 10).
            </p>
            <div className="flex flex-wrap gap-2.5">
              {PERSONALITY_TAGS.map((tag) => {
                const isSelected = formData.personality_tags.includes(tag.id);
                const isDisabled = !isSelected && formData.personality_tags.length >= 10;
                return (
                  <button
                    key={tag.id}
                    type="button"
                    onClick={() => toggleTag(tag.id)}
                    disabled={isDisabled}
                    className={cn(
                      "rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-200 active:scale-95",
                      isSelected
                        ? "bg-primary text-primary-foreground shadow-sm hover:opacity-90 scale-[1.02]"
                        : isDisabled
                        ? "border border-border bg-muted text-muted-foreground opacity-40 cursor-not-allowed"
                        : "border border-border bg-background text-foreground hover:border-primary/60 hover:bg-muted/50"
                    )}
                  >
                    {tag.label}
                  </button>
                );
              })}
            </div>
            {formData.personality_tags.length > 0 && (
              <div className="mt-4 pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground mb-2">Seleccionadas:</p>
                <div className="flex flex-wrap gap-1.5">
                  {formData.personality_tags.map((tagId) => {
                    const tag = PERSONALITY_TAGS.find((t) => t.id === tagId);
                    return tag ? (
                      <span key={tagId} className="rounded-full bg-primary/15 border border-primary/30 px-2.5 py-0.5 text-xs font-medium text-primary">
                        {tag.label}
                      </span>
                    ) : null;
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Owner Info */}
          <div className="rounded-2xl border border-border bg-card shadow-sm p-6">
            <h2 className="text-lg font-semibold text-foreground mb-1" style={{ fontFamily: "var(--font-bricolage-grotesque)" }}>
              👤 Tus Datos
            </h2>
            <p className="text-sm text-muted-foreground mb-5">
              Esta información es para contactarte cuando haya un match.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Tu Nombre <span className="text-primary">*</span>
                </label>
                <input
                  type="text"
                  name="owner_name"
                  value={formData.owner_name}
                  onChange={handleChange}
                  placeholder="María García"
                  maxLength={150}
                  className={cn(
                    "w-full rounded-lg border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all",
                    errors.owner_name ? "border-red-500/70" : "border-border"
                  )}
                />
                {errors.owner_name && <p className="text-xs mt-1.5 text-red-400">{errors.owner_name}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Correo Electrónico <span className="text-primary">*</span>
                </label>
                <input
                  type="email"
                  name="owner_email"
                  value={formData.owner_email}
                  onChange={handleChange}
                  placeholder="maria@ejemplo.com"
                  maxLength={320}
                  className={cn(
                    "w-full rounded-lg border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all",
                    errors.owner_email ? "border-red-500/70" : "border-border"
                  )}
                />
                {errors.owner_email && <p className="text-xs mt-1.5 text-red-400">{errors.owner_email}</p>}
              </div>
            </div>
          </div>

          {/* Submit Error */}
          {errors.submit && (
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400 animate-in fade-in slide-in-from-top-2 duration-300">
              <span className="font-medium">¡Oops!</span> {errors.submit}
            </div>
          )}

          {/* Submit Button */}
          <div className="flex flex-col sm:flex-row gap-3 pb-8">
            <button
              type="button"
              onClick={() => router.back()}
              className="flex-1 sm:flex-none rounded-lg border border-border bg-background px-6 py-3 text-sm font-medium text-foreground hover:bg-muted/50 transition-all active:scale-95"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className={cn(
                "flex-1 rounded-lg px-8 py-3 text-sm font-semibold transition-all active:scale-95",
                isSubmitting
                  ? "bg-primary/60 text-primary-foreground cursor-not-allowed"
                  : "bg-primary text-primary-foreground hover:opacity-90 shadow-md hover:shadow-lg"
              )}
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Creando perfil...
                </span>
              ) : (
                "🐾 Crear Perfil"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}