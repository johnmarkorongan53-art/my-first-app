export const metadata = { title: "Projects | Jhon Mark Orongan" };

const projects = [
  {
    id: 1,
    name: "Athlete Training Routine Scheduling and Monitoring System",
    description:
      "My capstone project for scheduling and tracking athletes' training routines.",
  },
  {
    id: 2,
    name: "Veterinary Supply Store System",
    description:
      "A CRUD system for products, categories, suppliers, customers and sales.",
  },
  {
    id: 3,
    name: "Personal Site",
    description: "This three-page site built with Next.js and Tailwind CSS.",
  },
];

export default function ProjectsPage() {
  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Projects</h1>
      <div className="space-y-4">
        {projects.map((project) => (
          <div key={project.id} className="rounded border border-gray-200 p-4">
            <h2 className="text-xl font-semibold">{project.name}</h2>
            <p className="text-gray-700">{project.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
