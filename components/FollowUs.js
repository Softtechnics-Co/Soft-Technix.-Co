import { AiFillInstagram } from "react-icons/ai";
import { BsFacebook } from "react-icons/bs";
import Reveal from "./Reveal";

export default function FollowUs() {
  return (
    <section className="py-16 px-4">
      <Reveal className="max-w-2xl mx-auto text-center border border-violet/15 rounded-2xl p-8 bg-white/50 dark:bg-white/5">
        <p className="eyebrow mb-3">Stay in the loop</p>
        <h2 className="font-display text-2xl lg:text-3xl font-bold mb-6">
          Follow our latest projects
        </h2>
        <div className="flex items-center justify-center gap-4">
          <a
            href="https://www.instagram.com/softtechnics.co/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 bg-gradient-to-tr from-amber-500 via-pink-600 to-violet text-white px-5 py-2.5 rounded-full font-medium hover:opacity-90 transition-opacity"
          >
            <AiFillInstagram size={20} /> Instagram
          </a>
          <a
            href="https://www.facebook.com/profile.php?id=61553570960175"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 bg-[#1877F2] text-white px-5 py-2.5 rounded-full font-medium hover:opacity-90 transition-opacity"
          >
            <BsFacebook size={18} /> Facebook
          </a>
        </div>
      </Reveal>
    </section>
  );
}
