import Link from "next/link";

export default function NotFound() {
  return (
    <div>
      <h1 className="mb-4 text-3xl font-bold">Projects page not found</h1>
      <p className="mb-4">This project does not exist in my project collection.</p>
      <Link href="/" className="text-blue-600 underline">
        Go back home
      </Link>
    </div>
  );
}
