export default function KpiCard({ label, value }: { label: string; value: string | number }) {
  return <div className="card"><p className="muted">{label}</p><h3>{value}</h3></div>;
}
