import Link from "next/link";

export default function Services() {
  return (
    <div>
      <h1>Services</h1>
      <div className="flex flex-row items-center gap-4">
        <Link className="text-blue-500" href="/">
          Home
        </Link>
        <Link className="text-blue-500" href="/about">
          About
        </Link>
      </div>
    </div>
  );
}
