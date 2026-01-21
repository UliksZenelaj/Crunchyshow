"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function FeedPost({
  postId,
  text,
  time,
  author,
  isLogged,
}: {
  postId: string;
  text: string;
  time: string;
  author: string;
  isLogged: boolean;
})
 {
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(0);

  const fetchLikes = async () => {
    const { data } = await supabase
      .from("likes")
      .select("*")
      .eq("post_id", postId);

    setCount(data?.length || 0);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      setLiked(data?.some((l) => l.user_id === user.id) || false);
    }
  };

  const toggleLike = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    if (liked) {
      await supabase
        .from("likes")
        .delete()
        .eq("post_id", postId)
        .eq("user_id", user.id);
    } else {
      await supabase.from("likes").insert({
        post_id: postId,
        user_id: user.id,
      });
    }

    fetchLikes();
  };

  useEffect(() => {
    fetchLikes();
  }, []);

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
         <p className="text-sm font-semibold mb-1">
            {author}
        </p>

      <p className="text-sm text-gray-800">{text}</p>

      <div className="mt-3 flex items-center gap-3 text-sm">
        <button
          disabled={!isLogged}
          onClick={toggleLike}
          className={liked ? "text-red-500" : "text-gray-400"}
        >
          ❤️
        </button>
        <span className="text-gray-500">{count}</span>
      </div>

      <p className="mt-2 text-xs text-gray-400">{time}</p>
    </div>
  );
}
