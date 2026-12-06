"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import * as accountClient from "../../account/client";
import * as cuisinesClient from "../../cuisines/client";
import * as imagesClient from "../../images/client";
import type { RecipeInput } from "../../recipes/client";

// Create/edit form for a chef's recipe. Ingredients are typed one per line.
export default function RecipeForm({
  initial,
  submitLabel,
  onSubmit,
  onCancel,
}: {
  initial?: RecipeInput;
  submitLabel: string;
  onSubmit: (recipe: RecipeInput) => Promise<void>;
  onCancel: () => void;
}) {
  const [form, setForm] = useState({
    name: initial?.name ?? "",
    thumbnail: initial?.thumbnail ?? "",
    category: initial?.category ?? "",
    area: initial?.area ?? "",
    ingredients: (initial?.ingredients ?? []).join("\n"),
    instructions: initial?.instructions ?? "",
  });
  const [cuisines, setCuisines] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    cuisinesClient
      .findCuisines()
      .then((all) => setCuisines(all.filter((c) => c.recipeCount > 0).map((c) => c.name)))
      .catch(() => setCuisines([]));
  }, []);

  const set = (field: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm({ ...form, [field]: e.target.value });

  // Uploads the chosen file right away and fills in the Photo URL with its address.
  const attach = async (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.target;
    const file = input.files?.[0];
    input.value = "";
    if (!file) return;
    if (!imagesClient.IMAGE_TYPES.includes(file.type)) return setError("Photo must be a JPEG, PNG, WebP or GIF");
    if (file.size > imagesClient.MAX_IMAGE_BYTES) return setError("Photo must be 2 MB or smaller");
    setError("");
    setUploading(true);
    try {
      const url = await imagesClient.uploadImage(file);
      setForm((current) => ({ ...current, thumbnail: url }));
    } catch (err) {
      setError(accountClient.errorMessage(err, "Couldn't upload the photo."));
    } finally {
      setUploading(false);
    }
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const ingredients = form.ingredients.split("\n").map((line) => line.trim()).filter(Boolean);
    if (!form.name.trim()) return setError("Give the recipe a name");
    if (ingredients.length === 0) return setError("Add at least one ingredient");
    if (!form.instructions.trim()) return setError("Add the instructions");
    if (form.thumbnail && !/^https?:\/\//i.test(form.thumbnail)) {
      return setError("Photo URL must start with http:// or https://");
    }
    setError("");
    setSaving(true);
    try {
      await onSubmit({
        name: form.name.trim(),
        thumbnail: form.thumbnail.trim(),
        category: form.category.trim(),
        area: form.area.trim(),
        ingredients,
        instructions: form.instructions.trim(),
      });
    } catch (err) {
      setError(accountClient.errorMessage(err, "Couldn't save the recipe."));
      setSaving(false);
    }
  };

  return (
    <form onSubmit={submit} noValidate className="flex max-w-xl flex-col gap-2">
      <label htmlFor="recipe-name">Name</label>
      <input id="recipe-name" value={form.name} onChange={set("name")} placeholder="e.g. Nonna's Lasagna" className="border p-1" />

      <label htmlFor="recipe-area">Cuisine</label>
      <input
        id="recipe-area"
        list="recipe-cuisines"
        value={form.area}
        onChange={set("area")}
        placeholder="e.g. Italian (pick one or type your own)"
        className="border p-1"
      />
      <datalist id="recipe-cuisines">
        {cuisines.map((c) => (
          <option key={c} value={c} />
        ))}
      </datalist>

      <label htmlFor="recipe-category">Category</label>
      <input id="recipe-category" value={form.category} onChange={set("category")} placeholder="e.g. Pasta, Dessert, Vegetarian" className="border p-1" />

      <label htmlFor="recipe-thumbnail">Photo URL</label>
      <input id="recipe-thumbnail" type="url" value={form.thumbnail} onChange={set("thumbnail")} placeholder="https://example.com/photo.jpg" className="border p-1" />
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <label htmlFor="recipe-photo-file">or attach a file (JPEG, PNG, WebP or GIF, up to 2 MB):</label>
        <input id="recipe-photo-file" type="file" accept={imagesClient.IMAGE_TYPES.join(",")} onChange={attach} disabled={uploading} />
        {uploading && <span>Uploading…</span>}
      </div>
      {form.thumbnail && /^https?:\/\//i.test(form.thumbnail) && (
        <div className="flex items-end gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={form.thumbnail} alt="Photo preview" className="h-24 w-24 object-cover border" />
          <button type="button" onClick={() => setForm({ ...form, thumbnail: "" })} className="btn text-sm">
            Remove photo
          </button>
        </div>
      )}

      <label htmlFor="recipe-ingredients">Ingredients (one per line)</label>
      <textarea
        id="recipe-ingredients"
        value={form.ingredients}
        onChange={set("ingredients")}
        rows={6}
        placeholder={"2 cups flour\n1 tsp salt"}
        className="border p-1"
      />

      <label htmlFor="recipe-instructions">Instructions</label>
      <textarea
        id="recipe-instructions"
        value={form.instructions}
        onChange={set("instructions")}
        rows={8}
        placeholder="Step by step. Each new line shows as its own paragraph."
        className="border p-1"
      />

      {error && <p role="alert" className="text-tomato">{error}</p>}
      <div className="flex gap-2">
        <button id="recipe-save-btn" type="submit" disabled={saving || uploading} className="btn btn-primary">
          {saving ? "Saving…" : submitLabel}
        </button>
        <button type="button" onClick={onCancel} className="btn">
          Cancel
        </button>
      </div>
    </form>
  );
}
