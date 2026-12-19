import Link from "next/link";
export default function NotFound() {
  return (
    <div className="container grid min-h-[70vh] place-items-center pt-24 text-center">
      <div>
        <p className="eyebrow">404 · Route not found</p>
        <h1 className="h-section mt-4">This connection doesn’t exist.</h1>
        <Link href="/" className="mt-8 inline-block text-accent hover:text-cyan">Return to headquarters →</Link>
      </div>
    </div>
  );
}
