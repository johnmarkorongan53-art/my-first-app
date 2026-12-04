import Link from "next/link";

export default function ProjectNotFound() {
  return (
    <div>
      <h1 className="mb-4 text-3xl font-bold">Project not found</h1>
      <p className="mb-4">
        This project does not exist in my projects collection.
      </p>
      <Link href="/" className="text-blue-600 underline">
        Go back home
      </Link>
    </div>
  );
}
