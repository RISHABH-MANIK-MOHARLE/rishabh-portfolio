/** 7-column hairline background grid used on dark sections. */
export default function GridBackground() {
  return (
    <div className="grid-bg" aria-hidden="true">
      {Array.from({ length: 7 }).map((_, i) => (
        <span key={i} />
      ))}
    </div>
  );
}
