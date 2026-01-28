"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [country, setCountry] = useState("Italia");

  const handleSubmit = async () => {
    setError(null);

    if (isLogin) {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setError(error.message);
        return;
      }

      router.push("/");
    } else {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            country,
          },
        },
      });

      if (error) {
        setError(error.message);
        return;
      }

      router.push("/");
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-pink-50 p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl p-6 shadow-sm">
        <h1 className="text-lg font-semibold mb-4">
          {isLogin ? "Accedi" : "Registrati"}
        </h1>

        <input
          className="w-full mb-3 border rounded-md px-3 py-2 text-sm"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="w-full mb-4 border rounded-md px-3 py-2 text-sm"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* ✅ UNA SOLA SELECT, SOLO IN REGISTRAZIONE */}
        {!isLogin && (
          <select
            className="w-full mb-4 border rounded-md px-3 py-2 text-sm"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
          >
            <option value="Italia">🇮🇹 Italia</option>
            <option value="Francia">🇫🇷 Francia</option>
            <option value="Germania">🇩🇪 Germania</option>
            <option value="Spagna">🇪🇸 Spagna</option>
          </select>
        )}

        {error && (
          <p className="text-sm text-red-500 mb-3">{error}</p>
        )}

        <button
          onClick={handleSubmit}
          className="w-full bg-red-500 text-white rounded-md py-2 text-sm font-medium"
        >
          {isLogin ? "Accedi" : "Crea account"}
        </button>

        <button
          onClick={() => setIsLogin(!isLogin)}
          className="mt-4 text-xs text-gray-500"
        >
          {isLogin
            ? "Non hai un account? Registrati"
            : "Hai già un account? Accedi"}
        </button>
      </div>
    </main>
  );
}
