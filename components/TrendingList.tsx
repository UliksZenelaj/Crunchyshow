"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Trending = {
  title: string;
  posts_count: number;
};

export default function TrendingList() {
  const [items, setItems] = useState<Trending[]>([]);

  useEffect(() => {
    supabase
      .from("trending_shows")
      .select("title, posts_count")
      .limit(5)
      .then(({ data }) => {
        setItems(data || []);
      });
  }, []);

  return (
    <ul className="space-y-3">
      {items.map((item, index) => (
        <li
          key={item.title}
          className="flex items-center justify-between text-sm"
        >
          <div className="flex items-center gap-3">
            <span className="w-5 text-right font-bold text-red-500">
              {index + 1}
            </span>
            <span className="font-medium">{item.title}</span>
          </div>

          <span className="text-xs text-gray-400">
            {item.posts_count}
          </span>
        </li>
      ))}
    </ul>
  );
}
