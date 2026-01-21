"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function ShareInput({ onPost }: { onPost: () => void }) {
  const [title, setTitle] = useState("");
  const [platform, setPlatform] = useState("");
  const [type, setType] = useState("serie");

  const handleSubmit = async () => {
    if (!title.trim()) return;

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const text = `sta guardando ${title} su ${platform || "—"}`;

    await supabase.from("posts").insert({
  user_id: user.id,
  author: user.email?.split("@")[0], // semplice e leggibile
  title,
  platform,
  content_type: type,
  text,
});


    setTitle("");
    setPlatform("");
    onPost();
  };

  return (
    <div className="mb-6 bg-white rounded-2xl p-4 shadow-sm space-y-3">
      <input
        placeholder="Cosa stai guardando?"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full text-sm focus:outline-none"
      />

      <input
        placeholder="Piattaforma (Netflix, Cinema...)"
        value={platform}
        onChange={(e) => setPlatform(e.target.value)}
        className="w-full text-sm focus:outline-none"
      />

      <div className="flex gap-4 text-sm">
        <label className="flex items-center gap-1">
          <input
            type="radio"
            checked={type === "serie"}
            onChange={() => setType("serie")}
          />
          Serie
        </label>
        <label className="flex items-center gap-1">
          <input
            type="radio"
            checked={type === "film"}
            onChange={() => setType("film")}
          />
          Film
        </label>
      </div>

      <button
        onClick={handleSubmit}
        className="text-sm text-red-500 font-medium"
      >
        Condividi
      </button>
    </div>
  );
}
