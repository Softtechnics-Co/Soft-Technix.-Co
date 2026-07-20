"use client";

import { useEffect, useState } from "react";
import { blogPosts as staticPosts } from "@/lib/data";
import { db } from "@/lib/firebase";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import BlogCard from "@/components/BlogCard";
import Reveal from "@/components/Reveal";
import SplitText from "@/components/SplitText";
import StrandsBackground from "@/components/backgrounds/StrandsBackground";
import Breadcrumbs from "@/components/Breadcrumbs";

export default function BlogPage() {
  const [posts, setPosts] = useState(staticPosts);

  useEffect(() => {
    const q = query(collection(db, "posts"), orderBy("date", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      const dynamicPosts = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      const merged = [...dynamicPosts, ...staticPosts].sort(
        (a, b) => new Date(b.date) - new Date(a.date)
      );
      setPosts(merged);
    });
    return () => unsub();
  }, []);

  return (
    <div className="relative px-4 pt-10 pb-16">
      <StrandsBackground />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog" }]} />
      <Reveal className="text-center mb-10">
        <SplitText
          as="h1"
          text="From the Blog"
          className="font-display text-3xl lg:text-4xl font-bold"
        />
        <p className="opacity-70 mt-2">Notes from projects we've actually shipped.</p>
        <a
          href="/rss.xml"
          className="inline-flex items-center gap-1 text-xs text-violet hover:underline mt-2"
        >
          Subscribe via RSS
        </a>
      </Reveal>
      <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
        {posts.map((post, i) => (
          <Reveal key={post.slug} delay={i * 80}>
            <BlogCard post={post} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
