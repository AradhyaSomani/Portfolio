/** Fixed layer behind the page: a faint drifting grid, plus film grain. */
export function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
      <div className="grid-mask absolute inset-0">
        <div className="grid-lines" />
      </div>
      <div className="grain absolute inset-0" />
    </div>
  );
}
