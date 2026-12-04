"use client";

export default function ProjectsError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const retry = () => reset();

  return (
    <div className="rounded border border-red-300 bg-red-50 p-6">
      <h1 className="mb-2 text-2xl font-bold text-red-700">Project error</h1>
      <p className="mb-4 text-red-700">{error.message}</p>
      <button
        type="button"
        onClick={retry}
        className="rounded bg-red-700 px-4 py-2 text-white hover:bg-red-800"
      >
        Try again
      </button>
    </div>
  );
}
