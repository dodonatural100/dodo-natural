"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { seedIngredientProducts } from "@/lib/actions/products";

export default function SeedIngredientsButton() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");

  async function handleClick() {
    setPending(true);
    setMessage("");
    try {
      const result = await seedIngredientProducts();
      if (result.success) {
        setMessage(
          result.added > 0
            ? `Added ${result.added} ingredient products.`
            : "All starter ingredients are already in your catalog."
        );
        router.refresh();
      } else {
        setMessage(result.error || "Something went wrong.");
      }
    } catch (err) {
      setMessage(err.message || "Something went wrong.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div style={{ marginBottom: 24 }}>
      <button className="btn btn-outline" onClick={handleClick} disabled={pending}>
        {pending ? "Adding..." : "Add Starter Carrier Oils, Essential Oils & Butters"}
      </button>
      {message && <p style={{ marginTop: 8, fontSize: ".85rem", color: "var(--ink-soft)" }}>{message}</p>}
    </div>
  );
}
