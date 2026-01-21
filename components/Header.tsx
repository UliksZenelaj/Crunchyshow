import Link from "next/link";
import { supabase } from "@/lib/supabase";


export default function Header({ isLogged }: { isLogged: boolean }) {
  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.reload();
  };

  return (
    <header className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b">
      <div className="max-w-md mx-auto flex items-center justify-between px-4 py-3">
        <img
            src="/logo.svg"
            alt="Crunchyshow"
            className="h-6"
        />

        {isLogged ? (
          <button
            onClick={handleLogout}
            className="text-sm font-medium border rounded-full px-4 py-1.5"
          >
            Esci
          </button>
        ) : (
          <Link
            href="/login"
            className="text-sm font-medium border rounded-full px-4 py-1.5"
          >
            Registrati
          </Link>
        )}
      </div>
    </header>
  );
}

