function Item({ q, a }: { q: string; a: string }) {
  const row = (
    <>
      <span className="font-display text-lg leading-snug text-[#161c19] sm:text-[21px] sm:leading-[35.7px]">{q}</span>
      <span aria-hidden className="font-manrope text-[21px] leading-[35.7px] text-[#6cadbc] transition-transform duration-200 group-open:rotate-45">
        +
      </span>
    </>
  );
  const cls = "flex w-full items-start justify-between gap-6 py-5";

  // No answer provided yet → a plain row (nothing to expand).
  if (!a.trim()) return <div className={`border-t border-[#dbe4e4] ${cls}`}>{row}</div>;

  return (
    <details className="group border-t border-[#dbe4e4]">
      <summary className={`${cls} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}>{row}</summary>
      <p className="pb-5 font-inter text-[15px] leading-6 text-px-body sm:max-w-[520px]">{a}</p>
    </details>
  );
}

export function Faq({ faq }: { faq: { q: string; a: string }[] }) {
  const half = Math.ceil(faq.length / 2);
  const cols = [faq.slice(0, half), faq.slice(half)];
  return (
    <div data-reveal className="mt-8 grid gap-x-6 md:grid-cols-2 lg:mt-12">
      {cols.map((items, i) => (
        <div key={i} className={`border-b border-[#dbe4e4] ${i === 1 ? "max-md:border-t-0" : "max-md:border-b-0"}`}>
          {items.map((it, j) => (
            <Item key={`${i}-${j}`} {...it} />
          ))}
        </div>
      ))}
    </div>
  );
}
