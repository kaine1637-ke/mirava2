export default function ComingSoon({ title }: { title: string }) {
  return (
    <div className="text-center py-5">
      <h1 className="page-title mb-2">{title}</h1>
      <p className="page-subtitle">This feature is not yet available.</p>
      <span className="badge rounded-pill badge-coming">Coming Soon</span>
    </div>
  );
}
