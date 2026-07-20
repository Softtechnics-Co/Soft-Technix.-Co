"use client";

import { useEffect, useState } from "react";
import { blogPosts as staticPosts } from "@/lib/data";
import { db } from "@/lib/firebase";
import { collection, getDocs, query, where } from "firebase/firestore";
import Reveal from "@/components/Reveal";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import { notFound, useParams } from "next/navigation";
import { useLanguage } from "@/components/LanguageProvider";

export default function BlogPostPage() {
  const params = useParams();
  const { lang, t } = useLanguage();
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

  const title = lang === "ur" && post.title_ur ? post.title_ur : post.title;
  const content = lang === "ur" && post.content_ur ? post.content_ur : post.content;
  const isTranslated = lang === "ur" && post.content_ur;

  return (
    <div className="px-4 pt-10 pb-20 max-w-2xl mx-auto">
      <Link
        href="/blog"
        className="inline-flex items-center gap-1 text-sm text-violet mb-8 hover:underline"
      >
        <FiArrowLeft /> {t("blog_back")}
      </Link>
      <Reveal>
        <p className="font-mono text-xs tracking-wider uppercase text-violet mb-3">
          {new Date(post.date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
          })}
        </p>
        <h1 className="font-display text-3xl lg:text-4xl font-bold mb-6">{title}</h1>
        <div className="flex items-center justify-between mb-6 -mt-2">
          <p className="text-xs opacity-50">
            {Math.max(1, Math.round((content || "").split(/\s+/).length / 200))} min read
          </p>
          <button
            onClick={() => {
              const shareData = { title, url: window.location.href };
              if (navigator.share) {
                navigator.share(shareData).catch(() => {});
              } else {
                navigator.clipboard.writeText(window.location.href);
              }
            }}
            className="text-xs text-violet hover:underline"
          >
            Share
          </button>
        </div>
        {lang === "ur" && !isTranslated && (
          <p className="text-xs opacity-50 mb-4 border border-violet/20 rounded-lg px-3 py-2 inline-block">
            This post isn't translated yet — showing the English version.
          </p>
        )}
        <div className="space-y-4 leading-relaxed opacity-90 whitespace-pre-line">
          {content}
        </div>
      </Reveal>
    </div>
  );
}
