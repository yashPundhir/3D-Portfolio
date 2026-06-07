export default function HeroCard() {
  return (
    <div
      className="
      absolute
      top-8
      left-8
      z-20

      w-[320px]

      rounded-3xl
      border border-zinc-800

      bg-zinc-950/80
      backdrop-blur-xl

      p-6
      text-zinc-100
    "
    >
      <h1 className="text-3xl font-bold text-amber-500">YASH PUNDHIR</h1>

      <p className="mt-2 text-zinc-300">Frontend Web Developer</p>

      <p className="mt-4 text-sm text-zinc-400">
        3+ Years Experience building scalable Fintech Products.
      </p>

      <div className="mt-4 flex gap-2">
        <span className="rounded-full bg-zinc-900 px-3 py-1 text-xs">
          React
        </span>

        <span className="rounded-full bg-zinc-900 px-3 py-1 text-xs">
          Next.js
        </span>

        <span className="rounded-full bg-zinc-900 px-3 py-1 text-xs">
          Tailwind
        </span>
      </div>
    </div>
  );
}
