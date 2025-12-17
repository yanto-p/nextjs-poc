import Link from "next/link";

export default function About() {
  return (
    <div>
      <h1>About</h1>
      <div className="flex flex-row items-center gap-4">
        <Link className="text-blue-500" href="/">
          Home
        </Link>
        <Link className="text-blue-500" href="/services">
          Services
        </Link>
      </div>
    </div>
  );
}
