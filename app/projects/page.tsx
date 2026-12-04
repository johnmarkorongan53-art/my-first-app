import Link from "next/link";
import { projects } from "@/lib/projects";

export const metadata = { title: "Projects | Jhon Mark Orongan" };

export default function ProjectsPage() {
  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Projects</h1>
      <div className="space-y-4">
        {projects.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="block rounded border border-gray-200 p-4 transition hover:border-blue-400 hover:bg-blue-50"
          >
            <h2 className="text-xl font-semibold">{project.name}</h2>
            <p className="text-gray-700">{project.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
