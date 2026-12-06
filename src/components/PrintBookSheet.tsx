import { getBookData } from '../data/book';
import type { BookLanguage, ContentBlock, TextSegment } from '../types/book';

interface PrintBookSheetProps {
  language: BookLanguage;
  ownerName: string;
}

function renderPrintSegments(segments: TextSegment[]) {
  return segments.map((seg, idx) => {
    if (typeof seg === 'string') return <span key={idx}>{seg}</span>;
    if (seg.type === 'br') return <br key={idx} />;
    if (seg.type === 'strong') return <strong key={idx}>{seg.text}</strong>;
    return <em key={idx}>{seg.text}</em>;
  });
}

function renderPrintBlock(block: ContentBlock, idx: number) {
  switch (block.type) {
    case 'h3':
      return (
        <h3 key={idx} className="mt-5 mb-2 font-sans text-base font-semibold text-black">
          {block.text}
        </h3>
      );
    case 'p':
      return (
        <p key={idx} className="mb-3 font-serif text-[11pt] leading-relaxed text-black">
          {renderPrintSegments(block.segments)}
        </p>
      );
    case 'blockquote':
      return (
        <blockquote
          key={idx}
          className="my-5 border-y border-neutral-400 py-3 text-center font-serif text-base italic text-black"
        >
          {block.text}
        </blockquote>
      );
    case 'ul':
      return (
        <ul key={idx} className="my-3 ml-6 list-disc space-y-1 font-serif text-[11pt] text-black">
          {block.items.map((item, i) => (
            <li key={i}>{renderPrintSegments(item)}</li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol key={idx} className="my-3 ml-6 list-decimal space-y-1 font-serif text-[11pt] text-black">
          {block.items.map((item, i) => (
            <li key={i}>{renderPrintSegments(item)}</li>
          ))}
        </ol>
      );
    case 'table':
      return (
        <table key={idx} className="my-4 w-full border-collapse text-left text-[9.5pt] text-black">
          <thead>
            <tr className="bg-neutral-100">
              {block.headers.map((h, i) => (
                <th key={i} className="border border-neutral-400 px-2.5 py-1.5 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, rIdx) => (
              <tr key={rIdx}>
                {row.map((cell, cIdx) => (
                  <td key={cIdx} className="border border-neutral-400 px-2.5 py-1.5">
                    {renderPrintSegments(cell)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      );
  }
}

export function PrintBookSheet({ language, ownerName }: PrintBookSheetProps) {
  const { meta, parts: bookParts, chapters: allChapters, appendices } = getBookData(language);
  const isAm = language === 'am';

  return (
    <div className="hidden print:block bg-white text-black px-8 py-6">
      <section className="border-b-2 border-neutral-800 pb-8 text-center">
        <h1 className="font-serif text-4xl font-bold tracking-tight text-black">
          {meta.title}
        </h1>
        <p className="mt-2 font-sans text-lg text-neutral-700">{meta.subtitle}</p>
        <p className="mx-auto mt-3 max-w-xl font-serif text-sm italic text-neutral-600">
          {meta.tagline}
        </p>
        <p className="mt-6 font-sans text-sm tracking-[0.08em] text-neutral-700">
          {isAm ? 'አዘጋጅ፦' : 'Prepared For:'} {ownerName.trim() || '_________________'}
        </p>
        <p className="mt-2 font-sans text-xs font-medium text-neutral-600">
          by Endale Tsegaye, 2026
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-serif text-2xl font-semibold text-black">{meta.prefaceTitle}</h2>
        {meta.prefaceParagraphs.map((para, idx) => (
          <p key={idx} className="mt-3 font-serif text-[11pt] leading-relaxed text-black">
            {para}
          </p>
        ))}
      </section>

      <section className="mt-8 border border-neutral-300 p-5">
        <h2 className="font-serif text-xl font-semibold text-black">
          {isAm ? 'ማውጫ (Table of Contents)' : 'Table of Contents'}
        </h2>
        <div className="mt-4 grid grid-cols-2 gap-x-8 gap-y-1 text-xs">
          {bookParts.map((part) => (
            <div key={part.id} className="mb-3 break-inside-avoid">
              <div className="font-sans font-bold text-neutral-800">
                {part.roman} — {part.title}
              </div>
              <ul className="mt-1 space-y-0.5">
                {allChapters
                  .filter((c) => c.partId === part.id)
                  .map((ch) => (
                    <li key={ch.id}>
                      {ch.number}. {ch.title}
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {bookParts.map((part) => (
        <section key={part.id} className="print-break-before mt-8">
          <h1 className="border-b-2 border-neutral-800 pb-2 font-serif text-3xl font-bold text-black">
            {part.roman} — {part.title}
          </h1>
          {allChapters
            .filter((c) => c.partId === part.id)
            .map((chapter) => (
              <article key={chapter.id} className="mt-8">
                <h2 className="border-b border-neutral-300 pb-1 font-serif text-2xl font-semibold text-black">
                  {isAm ? `ምዕራፍ ${chapter.number}፦` : `Chapter ${chapter.number}:`}{' '}
                  {chapter.title}
                </h2>
                <div className="mt-4">
                  {chapter.blocks.map((block, idx) => renderPrintBlock(block, idx))}
                </div>
                <div className="print-avoid-break mt-5 border border-neutral-400 bg-neutral-50 p-4">
                  <h4 className="font-sans text-xs font-bold text-black">
                    {isAm ? 'ይህን አሁን ያድርጉ (Do This Now)' : 'Do This Now'}
                  </h4>
                  <ol className="mt-2 ml-5 list-decimal space-y-1 font-sans text-xs text-black">
                    {chapter.doThisNow.map((action, aIdx) => (
                      <li key={aIdx}>{action}</li>
                    ))}
                  </ol>
                </div>
              </article>
            ))}
        </section>
      ))}

      <section className="print-break-before mt-8">
        <h1 className="border-b-2 border-neutral-800 pb-2 font-serif text-3xl font-bold text-black">
          {isAm ? 'አባሪዎች (Appendices)' : 'Appendices'}
        </h1>
        <div className="mt-6 space-y-4">
          {appendices.map((app) => (
            <div key={app.id} className="print-avoid-break border-b border-neutral-200 pb-3">
              <h2 className="font-serif text-lg font-semibold text-black">{app.title}</h2>
              <p className="mt-1 font-serif text-sm text-neutral-700">{app.summary}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center font-serif text-xs italic text-neutral-600">
          {meta.disclaimer}
        </p>
        <p className="mt-4 text-center font-sans text-xs text-neutral-600">
          {isAm ? '— የመጽሐፉ መጨረሻ —' : '— End of Book —'} · by Endale Tsegaye, 2026
        </p>
      </section>
    </div>
  );
}
