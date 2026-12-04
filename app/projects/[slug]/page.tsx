import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/lib/projects";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // 2-second demo delay so the loading.tsx screen can be observed.
  await new Promise((resolve) => setTimeout(resolve, 2000));

  if (slug === "broken") {
    throw new Error("We could not load this project. Please try again.");
  }

  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <article>
      <h1 className="mb-4 text-3xl font-bold">{project.name}</h1>
      <p className="mb-6 text-lg text-gray-700">{project.description}</p>
      <Link href="/projects" className="text-blue-600 underline">
        Back to projects
      </Link>
    </article>
  );
}
