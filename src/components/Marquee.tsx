/** Endless type band. Decorative: the same words appear as real text elsewhere. */
export function Marquee({ text, className, reverse = false }: { text: string; className: string; reverse?: boolean }) {
  return (
    <div className={className} aria-hidden="true">
      <div className={reverse ? "marquee rev" : "marquee"}>
        <span className="ghost-text" data-text={text} />
        <span className="ghost-text" data-text={text} />
      </div>
    </div>
  );
}
