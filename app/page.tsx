"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import SectionCard from "@/components/SectionCard";
import TrendingList from "@/components/TrendingList";
import PlatformList from "@/components/PlatformList";
import FeedPost from "@/components/FeedPost";
import ShareInput from "@/components/ShareInput";
import { supabase } from "@/lib/supabase";

type Post = {
  id: string;
  text: string;
  user_id: string;
  created_at: string;
  author: string | null;
};

export default function Home() {
  const [isLogged, setIsLogged] = useState(false);
  const [posts, setPosts] = useState<Post[]>([]);
  const [country, setCountry] = useState<string | null>(null);

  // 🔹 Fetch posts
  const fetchPosts = async () => {
    const { data } = await supabase
      .from("posts")
      .select("*")
      .order("created_at", { ascending: false });

    setPosts(data || []);
  };

  // 🔹 Fetch country from profile
  useEffect(() => {
    const fetchCountry = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) return;

      const { data } = await supabase
        .from("profiles")
        .select("country")
        .eq("id", user.id)
        .single();

      if (data?.country) {
        setCountry(data.country);
      }
    };

    fetchCountry();
  }, []);

  // 🔹 Auth + posts
  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setIsLogged(!!data.user);
    });

    fetchPosts();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_e, session) => {
      setIsLogged(!!session?.user);
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <main className="min-h-screen bg-pink-50">
      <Header isLogged={isLogged} />

      <div className="p-4 max-w-md mx-auto">
        {/* ✅ AREA + SLOGAN */}
        <div className="text-center mt-4 mb-6">
          {country && (
            <p className="text-sm text-gray-500 mb-1">{country}</p>
          )}
          <p className="text-base font-medium">
            Scopri gli show di tendenza e cosa guardano gli amici
          </p>
        </div>

        <SectionCard title="🔥 In tendenza questa settimana">
          <TrendingList />
        </SectionCard>

        <SectionCard title="📺 Piattaforme più popolari">
          <PlatformList />
        </SectionCard>

        <h3 className="font-semibold mb-3">👀 Cosa stanno guardando</h3>

        {isLogged && <ShareInput onPost={fetchPosts} />}

        {posts.map((post) => (
          <FeedPost
            key={post.id}
            postId={post.id}
            author={post.author ?? "Anonimo"}
            text={post.text}
            time={new Date(post.created_at).toLocaleDateString()}
            isLogged={isLogged}
          />
        ))}
      </div>
    </main>
  );
}
