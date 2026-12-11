import { Globe, Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '../hooks/useBookState';
import type { AppView, BookLanguage } from '../types/book';

interface TopBarProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  language: BookLanguage;
  onLanguageChange: (language: BookLanguage) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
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
  language,
  onLanguageChange,
  theme,
  onToggleTheme,
}: TopBarProps) {
  const navItems = NAV_ITEMS[language];
  const isAm = language === 'am';
  const brandTitle = isAm ? 'ሥራ አስኪያጅም ባለቤትም ይሁኑ !!' : 'Be Both Owner & Manager !!';
  const modeLabel =
    theme === 'dark'
      ? isAm
        ? 'ብሩህ ገጽታ'
        : 'Bright Mode'
      : isAm
        ? 'ጨለማ ገጽታ'
        : 'Dark Mode';

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-[#F8FAFC]/95 backdrop-blur-md dark:border-white/[0.08] dark:bg-[#0D0E11]/95">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 sm:gap-6 px-4 py-3 sm:px-8">
        <button
          type="button"
          onClick={() => onNavigate('overview')}
          className="text-sm sm:text-[15px] font-semibold tracking-tight text-[#0F172A] hover:text-[#5E6AD2] dark:text-[#F7F8F8] dark:hover:text-[#A78BFA] transition-colors duration-150 whitespace-nowrap shrink-0 truncate max-w-[175px] sm:max-w-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5E6AD2]"
        >
          {brandTitle}
        </button>

        <nav
          aria-label={isAm ? 'ዋና ክፍሎች' : 'Primary navigation'}
          className="hidden lg:flex items-center gap-5 xl:gap-6"
        >
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative py-1 text-[13px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5E6AD2] ${
                  isActive
                    ? 'text-[#0F172A] dark:text-[#F7F8F8]'
                    : 'text-[#475569] hover:text-[#0F172A] dark:text-[#8A8F98] dark:hover:text-[#F7F8F8]'
                }`}
              >
                {item.label}
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[13px] h-[2px] bg-[#5E6AD2]"
                  />
                ) : null}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          {/* Language Selection Mode */}
          <div
            role="group"
            aria-label={isAm ? 'የቋንቋ ምርጫ' : 'Language selection mode'}
            className="inline-flex items-center rounded-lg border border-slate-200 bg-white p-0.5 dark:border-white/[0.08] dark:bg-[#141518] shrink-0"
          >
            <Globe
              aria-hidden="true"
              className="ml-1.5 mr-1 hidden sm:block h-3.5 w-3.5 text-[#64748B] dark:text-[#5C616B] shrink-0"
            />
            <button
              type="button"
              onClick={() => onLanguageChange('am')}
              aria-pressed={language === 'am'}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                language === 'am'
                  ? 'bg-[#5E6AD2] text-white'
                  : 'text-[#475569] hover:text-[#0F172A] dark:text-[#8A8F98] dark:hover:text-[#F7F8F8]'
              }`}
            >
              አማርኛ
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              aria-pressed={language === 'en'}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                language === 'en'
                  ? 'bg-[#5E6AD2] text-white'
                  : 'text-[#475569] hover:text-[#0F172A] dark:text-[#8A8F98] dark:hover:text-[#F7F8F8]'
              }`}
            >
              English
            </button>
          </div>

          {/* Bright Mode / Dark Mode Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={modeLabel}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A] hover:border-slate-300 hover:bg-slate-50 dark:border-white/[0.08] dark:bg-[#141518] dark:text-[#F7F8F8] dark:hover:border-white/[0.16] dark:hover:bg-[#1C1E24] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E6AD2]"
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5 text-[#FBBF24]" />
            ) : (
              <Moon className="h-3.5 w-3.5 text-[#5E6AD2]" />
            )}
            <span className="hidden sm:inline">{modeLabel}</span>
          </button>
        </div>
      </div>

      {/* Compact single-line nav for tablet/mobile */}
      <nav
        aria-label={isAm ? 'የሞባይል ክፍሎች' : 'Mobile navigation'}
        className="flex lg:hidden items-center gap-5 overflow-x-auto border-t border-slate-200 px-4 py-2 dark:border-white/[0.08]"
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
                  ? 'text-[#5E6AD2] underline underline-offset-4 dark:text-[#A78BFA]'
                  : 'text-[#475569] dark:text-[#8A8F98]'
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
