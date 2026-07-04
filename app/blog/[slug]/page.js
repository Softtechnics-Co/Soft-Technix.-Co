"use client";

import { useEffect, useState } from "react";
import { blogPosts as staticPosts } from "@/lib/data";
import { db } from "@/lib/firebase";
import { collection, getDocs, query, where } from "firebase/firestore";
import Reveal from "@/components/Reveal";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import { notFound, useParams } from "next/navigation";

export default function BlogPostPage() {
  const params = useParams();
  const [post, setPost] = useState(() =>
    staticPosts.find((p) => p.slug === params.slug) || null
  );
  const [checked, setChecked] = useState(!!post);

  useEffect(() => {
    if (post) return;
    const load = async () => {
      const q = query(collection(db, "posts"), where("slug", "==", params.slug));
      const snap = await getDocs(q);
      if (!snap.empty) {
        setPost({ id: snap.docs[0].id, ...snap.docs[0].data() });
      }
      setChecked(true);
    };
    load();
  }, [params.slug, post]);

  if (checked && !post) notFound();
  if (!post) return <div className="min-h-[40vh]" />;

  return (
    <div className="px-4 pt-10 pb-20 max-w-2xl mx-auto">
      <Link
        href="/blog"
        className="inline-flex items-center gap-1 text-sm text-violet mb-8 hover:underline"
      >
        <FiArrowLeft /> Back to blog
      </Link>
      <Reveal>
        <p className="font-mono text-xs tracking-wider uppercase text-violet mb-3">
          {new Date(post.date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
          })}
        </p>
        <h1 className="font-display text-3xl lg:text-4xl font-bold mb-6">{post.title}</h1>
        <div className="space-y-4 leading-relaxed opacity-90 whitespace-pre-line">
          {post.content}
        </div>
      </Reveal>
    </div>
  );
}
