export default function ProjectsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <section>
      <h2 className="mb-4 border-b pb-2 text-xl font-semibold text-blue-700">
        Jhon Mark's Project Collection
      </h2>
      {children}
    </section>
  );
}
