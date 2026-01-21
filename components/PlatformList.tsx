"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Platform = {
  platform: string;
  posts_count: number;
};

export default function PlatformList() {
  const [items, setItems] = useState<Platform[]>([]);

  useEffect(() => {
    supabase
      .from("trending_platforms")
      .select("platform, posts_count")
      .limit(5)
      .then(({ data }) => {
        setItems(data || []);
      });
  }, []);

  return (
    <ul className="space-y-3">
      {items.map((item, index) => (
        <li
          key={item.platform}
          className="flex items-center justify-between text-sm"
        >
          <div className="flex items-center gap-3">
            <span className="w-5 text-right font-bold text-gray-400">
              {index + 1}
            </span>
            <span className="font-medium">{item.platform}</span>
          </div>

          <span className="text-xs text-gray-400">
            {item.posts_count}
          </span>
        </li>
      ))}
    </ul>
  );
}
