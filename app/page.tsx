import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-between">
      <header />
      <div className="w-full relative flex items-center justify-center">
        <Image
          src="/logo.svg"
          alt="Logo"
          width={160}
          height={160}
          priority
          className="animate-[wiggle_6s_linear_infinite]"
        />
        <h1 className="absolute text-center font-bold tracking-tighter leading-none text-6xl md:text-8xl mix-blend-difference">
          Under
          <br />
          Construction
        </h1>
      </div>
      <footer className="w-full flex flex-col-reverse md:flex-row items-center justify-between gap-1 p-4 text-sm">
        <p>&copy; 2026</p>
        <a
          href="mailto:hi@ericschmidt.de"
          className="hover:text-orange-500 transition-colors duration-300"
        >
          hi@ericschmidt.de
        </a>
      </footer>
    </div>
  );
}
