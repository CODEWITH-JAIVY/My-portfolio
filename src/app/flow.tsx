export function Flow({ items }: { items: string[] }) {
  return (
    <ol className="flow">
      {items.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ol>
  );
}
