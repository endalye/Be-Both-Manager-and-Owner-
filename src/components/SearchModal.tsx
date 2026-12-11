import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { getBookData } from '../data/book';
import type { BookLanguage, ContentBlock, TextSegment } from '../types/book';

interface SearchModalProps {
  language: BookLanguage;
  isOpen: boolean;
  onClose: () => void;
  onSelectChapter: (chapterNumber: number) => void;
  onSelectAppendix: (appendixId: string) => void;
}

function segmentsToText(segments: TextSegment[]): string {
  return segments
    .map((seg) => (typeof seg === 'string' ? seg : seg.text ?? ''))
    .join('');
}

function blockToText(block: ContentBlock): string {
  switch (block.type) {
    case 'h3':
    case 'blockquote':
      return block.text;
    case 'p':
      return segmentsToText(block.segments);
    case 'ul':
    case 'ol':
      return block.items.map(segmentsToText).join(' ');
    case 'table':
      return [
        block.headers.join(' '),
        ...block.rows.map((row) => row.map(segmentsToText).join(' ')),
      ].join(' ');
  }
}

export function SearchModal({
  language,
  isOpen,
  onClose,
  onSelectChapter,
  onSelectAppendix,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const { chapters: allChapters, appendices } = getBookData(language);
  const isAm = language === 'am';

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        chapters: allChapters.slice(0, 6).map((ch) => ({
          chapter: ch,
          snippet: ch.partRoman + ' · ' + ch.partTitle,
        })),
        appendices: appendices.slice(0, 3),
      };
    }

    const chapterMatches = allChapters
      .flatMap((ch) => {
        const fullText = [
          ch.title,
          ch.partTitle,
          ...ch.blocks.map(blockToText),
          ...ch.doThisNow,
        ].join(' ');
        const idx = fullText.toLowerCase().indexOf(q);
        if (idx === -1) return [];
        const start = Math.max(0, idx - 45);
        const end = Math.min(fullText.length, idx + 115);
        const snippet =
          (start > 0 ? '…' : '') +
          fullText.slice(start, end).trim() +
          (end < fullText.length ? '…' : '');
        return [{ chapter: ch, snippet }];
      })
      .slice(0, 10);

    const appendixMatches = appendices.filter(
      (app) =>
        app.title.toLowerCase().includes(q) ||
        app.summary.toLowerCase().includes(q),
    );

    return { chapters: chapterMatches, appendices: appendixMatches };
  }, [allChapters, appendices, query]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isAm ? 'የመጽሐፉን ይዘት ይፈልጉ' : 'Search book contents'}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 px-4 pt-16 sm:pt-24 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-[10px] border border-slate-200 bg-white dark:border-white/[0.16] dark:bg-[#141518]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3.5 dark:border-white/[0.08]">
          <Search className="h-4 w-4 text-[#64748B] dark:text-[#8A8F98] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isAm
                ? 'ምዕራፎችን፣ ጽንሰ-ሐሳቦችን፣ VAT፣ COGS፣ KPI፣ ውክልና ወይም ቅጾችን ይፈልጉ...'
                : 'Search chapters, frameworks, VAT, COGS, KPI, delegation, or templates...'
            }
            className="w-full bg-transparent text-sm text-[#0F172A] placeholder-[#64748B] focus:outline-none dark:text-[#F7F8F8] dark:placeholder-[#5C616B]"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={isAm ? 'ፍለጋውን ዝጋ' : 'Close search'}
            className="flex h-8 w-8 items-center justify-center rounded-md text-[#64748B] hover:bg-slate-100 hover:text-[#0F172A] dark:text-[#8A8F98] dark:hover:bg-[#1C1E24] dark:hover:text-[#F7F8F8] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-slate-200 dark:divide-white/[0.08]">
          {results.chapters.length === 0 && results.appendices.length === 0 ? (
            <div className="px-6 py-10 text-center text-sm text-[#64748B] dark:text-[#8A8F98]">
              {isAm
                ? `ለ«${query}» የሚዛመድ ይዘት አልተገኘም።`
                : `No matches found for “${query}”.`}
            </div>
          ) : (
            <>
              {results.chapters.map(({ chapter, snippet }) => (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => {
                    onSelectChapter(chapter.number);
                    onClose();
                  }}
                  className="flex w-full items-start justify-between gap-4 px-5 py-3.5 text-left hover:bg-slate-50 dark:hover:bg-[#1C1E24] transition-colors duration-150 cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-[#64748B] dark:text-[#5C616B] tabular-nums">
                      {isAm ? `ምዕራፍ ${chapter.number}` : `Chapter ${chapter.number}`} ·{' '}
                      {chapter.partRoman}
                    </div>
                    <div className="mt-0.5 text-[15px] font-semibold text-[#0F172A] dark:text-[#F7F8F8]">
                      {chapter.title}
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#475569] dark:text-[#8A8F98]">
                      {snippet}
                    </p>
                  </div>
                  <ArrowRight className="mt-2 h-4 w-4 shrink-0 text-[#64748B] dark:text-[#5C616B]" />
                </button>
              ))}

              {results.appendices.map((app) => (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => {
                    onSelectAppendix(app.id);
                    onClose();
                  }}
                  className="flex w-full items-start justify-between gap-4 px-5 py-3.5 text-left hover:bg-slate-50 dark:hover:bg-[#1C1E24] transition-colors duration-150 cursor-pointer"
                >
                  <div className="min-w-0">
                    <span className="inline-flex items-center rounded border border-[#10B981]/30 bg-[#10B981]/12 px-2 py-0.5 text-[11px] font-medium text-[#059669] dark:text-[#34D399]">
                      {isAm
                        ? `ተግባራዊ ቅጽ · ምዕራፍ ${app.relatedChapter}`
                        : `Working Template · Ch. ${app.relatedChapter}`}
                    </span>
                    <div className="mt-1 text-[15px] font-semibold text-[#0F172A] dark:text-[#F7F8F8]">
                      {app.title}
                    </div>
                    <p className="mt-1 text-xs text-[#475569] dark:text-[#8A8F98]">
                      {app.summary}
                    </p>
                  </div>
                  <ArrowRight className="mt-2 h-4 w-4 shrink-0 text-[#64748B] dark:text-[#5C616B]" />
                </button>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
