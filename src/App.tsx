import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { PageFive } from './components/PageFive';
import { PageFour } from './components/PageFour';
import { PageOne } from './components/PageOne';
import { PageSix } from './components/PageSix';
import { PageThree } from './components/PageThree';
import { PageTwo } from './components/PageTwo';
import { stopTtsAudio } from './utils/ttsPlayer';

type PageId = 1 | 2 | 3 | 4 | 5 | 6;

const PAGES: readonly PageId[] = [1, 2, 3, 4, 5, 6];

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '');
  if (hash === '2') return 2;
  if (hash === '3') return 3;
  if (hash === '4') return 4;
  if (hash === '5') return 5;
  if (hash === '6') return 6;
  return 1;
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);
  const tabRefs = useRef<Record<PageId, HTMLButtonElement | null>>({
    1: null,
    2: null,
    3: null,
    4: null,
    5: null,
    6: null,
  });

  useEffect(() => {
    const handleHashChange = () => {
      stopTtsAudio();
      setActivePage(getInitialPage());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const selectPage = (page: PageId) => {
    stopTtsAudio();
    setActivePage(page);
    const targetHash = `#${page}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = PAGES[(index + 1) % PAGES.length];
      selectPage(next);
      tabRefs.current[next]?.focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = PAGES[(index - 1 + PAGES.length) % PAGES.length];
      selectPage(prev);
      tabRefs.current[prev]?.focus();
    }
  };

  const isSkyPage = activePage === 5;

  return (
    <div
      className={`min-h-screen flex flex-col transition-colors duration-300 ${
        isSkyPage
          ? 'bg-gradient-to-b from-[#e4f1fc] via-[#f1f7fd] to-[#f8fbff] text-slate-800'
          : 'bg-[#080b12] text-[#f4f1ea] bg-[radial-gradient(ellipse_at_top,rgba(30,58,138,0.18),transparent_55%)]'
      }`}
    >
      <header
        className={`border-b transition-colors duration-300 ${
          isSkyPage
            ? 'border-sky-200/75 bg-white/80 backdrop-blur-md'
            : 'border-white/10 bg-[#080b12]/90'
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-center px-4 py-4 sm:px-8">
          <nav aria-label="Páginas">
            <div
              role="tablist"
              aria-label="Páginas"
              className={`inline-flex items-center gap-1 rounded-xl border p-1 transition-colors ${
                isSkyPage
                  ? 'border-sky-200/80 bg-sky-50/90 shadow-xs'
                  : 'border-white/10 bg-[#101521]'
              }`}
            >
              {PAGES.map((page, index) => {
                const isActive = activePage === page;
                return (
                  <button
                    key={page}
                    ref={(el) => {
                      tabRefs.current[page] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`tab-${page}`}
                    aria-selected={isActive}
                    aria-controls={`panel-${page}`}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => selectPage(page)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    className={`min-h-[40px] min-w-[44px] sm:min-w-[58px] whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-sm font-medium tabular-nums transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 cursor-pointer sm:px-5 ${
                      isSkyPage
                        ? isActive
                          ? 'bg-sky-600 text-white shadow-sm focus-visible:outline-sky-500'
                          : 'text-slate-600 hover:bg-white/80 hover:text-sky-900 focus-visible:outline-sky-500'
                        : isActive
                          ? 'bg-[#f4f1ea] text-[#090c14] shadow-sm focus-visible:outline-amber-400'
                          : 'text-slate-400 hover:text-[#f4f1ea] focus-visible:outline-amber-400'
                    }`}
                  >
                    {page}
                  </button>
                );
              })}
            </div>
          </nav>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 px-4 py-6 sm:px-8 sm:py-10">
        {PAGES.map((page) => {
          if (activePage !== page) return null;
          return (
            <section
              key={page}
              id={`panel-${page}`}
              role="tabpanel"
              aria-labelledby={`tab-${page}`}
              className={`animate-page-enter flex-1 overflow-hidden transition-colors ${
                isSkyPage
                  ? 'rounded-3xl border border-sky-200/80 bg-gradient-to-b from-[#fafdff] via-[#ffffff] to-[#f4f9fe] shadow-[0_24px_60px_rgba(37,99,166,0.09)]'
                  : 'rounded-2xl border border-white/10 bg-[#0f1420] shadow-[0_24px_60px_rgba(0,0,0,0.45)]'
              }`}
            >
              {page === 1 ? (
                <PageOne />
              ) : page === 2 ? (
                <PageTwo />
              ) : page === 3 ? (
                <PageThree />
              ) : page === 4 ? (
                <PageFour />
              ) : page === 5 ? (
                <PageFive />
              ) : (
                <PageSix />
              )}
            </section>
          );
        })}
      </main>
    </div>
  );
}
