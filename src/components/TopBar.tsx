import { Globe, Printer } from 'lucide-react';
import type { AppView, BookLanguage } from '../types/book';

interface TopBarProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  onPrint: () => void;
  language: BookLanguage;
  onLanguageChange: (language: BookLanguage) => void;
}

const NAV_ITEMS: Record<BookLanguage, { id: AppView; label: string }[]> = {
  am: [
    { id: 'overview', label: 'አጠቃላይ እይታ' },
    { id: 'chapters', label: 'ምዕራፎች' },
    { id: 'accounting', label: 'የሂሳብ መለማመጃ' },
    { id: 'actions', label: 'የተግባር ዕቅድ' },
    { id: 'appendices', label: 'አባሪዎች' },
    { id: 'roadmap', label: 'የ90 ቀን ዕቅድ' },
  ],
  en: [
    { id: 'overview', label: 'Overview' },
    { id: 'chapters', label: 'Chapters' },
    { id: 'accounting', label: 'Accounting' },
    { id: 'actions', label: 'Action Plan' },
    { id: 'appendices', label: 'Appendices' },
    { id: 'roadmap', label: '90-Day Plan' },
  ],
};

export function TopBar({
  currentView,
  onNavigate,
  onPrint,
  language,
  onLanguageChange,
}: TopBarProps) {
  const navItems = NAV_ITEMS[language];
  const brandTitle =
    language === 'am' ? 'ሥራ አስኪያጅም ባለቤትም ይሁኑ !!' : 'Be Both Owner & Manager !!';
  const printLabel = language === 'am' ? 'የሕትመት ቅጂ' : 'Print Edition';

  return (
    <header className="no-print sticky top-0 z-30 border-b border-[#DCE1E7] bg-[#F8F9FA]/95 backdrop-blur-sm dark:border-[#27313D] dark:bg-[#11161C]/95">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 sm:gap-6 px-4 py-3.5 sm:px-8">
        <button
          type="button"
          onClick={() => onNavigate('overview')}
          className="font-serif text-base sm:text-lg font-semibold tracking-tight text-[#182026] hover:text-[#1E3A8A] dark:text-[#E6ECF2] dark:hover:text-[#93C5FD] transition-colors duration-150 whitespace-nowrap shrink-0 truncate max-w-[180px] sm:max-w-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A]"
        >
          {brandTitle}
        </button>

        <nav
          aria-label={language === 'am' ? 'ዋና ክፍሎች' : 'Primary navigation'}
          className="hidden lg:flex items-center gap-5 xl:gap-7"
        >
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A] ${
                  isActive
                    ? 'text-[#1E3A8A] dark:text-[#93C5FD]'
                    : 'text-[#4B5563] hover:text-[#182026] dark:text-[#9AA8B4] dark:hover:text-[#E6ECF2]'
                }`}
              >
                {item.label}
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[15px] h-[2px] bg-[#1E3A8A] dark:bg-[#93C5FD]"
                  />
                ) : null}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          {/* Language Selection Mode (Top-Right Corner) */}
          <div
            role="group"
            aria-label={language === 'am' ? 'የቋንቋ ምርጫ' : 'Language selection mode'}
            className="inline-flex items-center rounded-md border border-[#DCE1E7] bg-white p-0.5 dark:border-[#27313D] dark:bg-[#181F27] shrink-0"
          >
            <Globe
              aria-hidden="true"
              className="ml-1.5 mr-1 hidden sm:block h-3.5 w-3.5 text-[#5A6775] dark:text-[#8E9BA8] shrink-0"
            />
            <button
              type="button"
              onClick={() => onLanguageChange('am')}
              aria-pressed={language === 'am'}
              className={`rounded px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                language === 'am'
                  ? 'bg-[#1E3A8A] text-white dark:bg-[#93C5FD] dark:text-[#11161C]'
                  : 'text-[#4B5563] hover:text-[#182026] dark:text-[#9AA8B4] dark:hover:text-[#E6ECF2]'
              }`}
            >
              አማርኛ
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              aria-pressed={language === 'en'}
              className={`rounded px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                language === 'en'
                  ? 'bg-[#1E3A8A] text-white dark:bg-[#93C5FD] dark:text-[#11161C]'
                  : 'text-[#4B5563] hover:text-[#182026] dark:text-[#9AA8B4] dark:hover:text-[#E6ECF2]'
              }`}
            >
              English
            </button>
          </div>

          <button
            type="button"
            onClick={onPrint}
            aria-label={printLabel}
            className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 text-xs font-semibold text-white bg-[#182026] hover:bg-[#1E3A8A] dark:bg-[#E6ECF2] dark:text-[#11161C] dark:hover:bg-[#93C5FD] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
          >
            <Printer className="h-3.5 w-3.5 sm:hidden" />
            <span className="hidden sm:inline">{printLabel}</span>
          </button>
        </div>
      </div>

      {/* Compact single-line nav for tablet/mobile */}
      <nav
        aria-label={language === 'am' ? 'የሞባይል ክፍሎች' : 'Mobile navigation'}
        className="flex lg:hidden items-center gap-5 overflow-x-auto border-t border-[#E6EAEF] px-4 py-2 dark:border-[#222B35]"
      >
        {navItems.map((item) => {
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`py-1 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'text-[#1E3A8A] underline underline-offset-4 dark:text-[#93C5FD]'
                  : 'text-[#5A6775] dark:text-[#8E9BA8]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
