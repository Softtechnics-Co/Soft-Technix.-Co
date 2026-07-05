import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <p className="font-mono text-violet text-sm tracking-widest mb-4">ERROR 404</p>
      <h1 className="font-display text-4xl lg:text-5xl font-bold mb-4">
        This page wandered off
      </h1>
      <p className="opacity-70 max-w-md mb-8">
        The page you're looking for doesn't exist or may have moved. Let's get you
        back on track.
      </p>
      <Link
        href="/"
        className="bg-violet text-white px-6 py-3 rounded-full font-medium hover:bg-violet-dark transition-colors"
      >
        Back to Home
      </Link>
    </div>
  );
}
