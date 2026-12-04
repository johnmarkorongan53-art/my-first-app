export type Project = {
  slug: string;
  name: string;
  description: string;
};

export const projects: Project[] = [
  {
    slug: "athlete-training-system",
    name: "Athlete Training Routine Scheduling and Monitoring System",
    description:
      "A capstone system for scheduling, monitoring, and documenting athletes' training routines.",
  },
  {
    slug: "veterinary-supply-store",
    name: "Veterinary Supply Store System",
    description:
      "A CRUD system for managing veterinary products, categories, suppliers, customers, and sales.",
  },
  {
    slug: "personal-nextjs-site",
    name: "Personal Next.js Site",
    description:
      "A responsive three-page personal site created with Next.js and Tailwind CSS.",
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
