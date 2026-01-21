export default function SectionCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-6">
      <h2 className="mb-3 text-sm font-semibold tracking-tight text-gray-900">
        {title}
      </h2>

      <div className="bg-white rounded-2xl p-4 shadow-sm">
        {children}
      </div>
    </section>
  );
}
