import Link from "next/link";

export default function NotFound() {
  return (
    <div>
      <h1 className="mb-4 text-3xl font-bold">Page not found</h1>
      <Link href="/" className="text-blue-600 underline">
        Go back home
      </Link>
    </div>
  );
}
