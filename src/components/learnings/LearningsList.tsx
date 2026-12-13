import React, { useState, useMemo } from "react";
import {
  Search,
  BookOpen,
  ArrowRight,
  ArrowLeft,
  X,
  Sparkles,
} from "lucide-react";
import {
  LearningArticle,
  learningArticles,
} from "../../data/learningsData";

interface LearningsListProps {
  articles?: LearningArticle[];
  isLoading?: boolean;
  onSelectArticle: (slug: string) => void;
  onBackToPortfolio: () => void;
}

export const LearningsList: React.FC<LearningsListProps> = ({
  articles,
  isLoading = false,
  onSelectArticle,
  onBackToPortfolio,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>("");

  const allArticles = articles || learningArticles;

  const filteredArticles = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return allArticles;

    return allArticles.filter((article) => {
      return (
        article.title.toLowerCase().includes(query) ||
        article.summary.toLowerCase().includes(query) ||
        article.category.toLowerCase().includes(query) ||
        article.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    });
  }, [allArticles, searchQuery]);

  return (
    <div className="min-h-screen text-slate">
      {/* Top Navbar */}
      <header className="sticky top-0 z-20 border-b border-slate-dark/30 bg-navy/90 backdrop-blur-md px-6 py-4 sm:px-12">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onBackToPortfolio}
              className="group flex items-center gap-2 rounded px-3 py-1.5 text-xs font-mono font-medium text-slate hover:text-teal hover:bg-navy-card transition-all"
            >
              <ArrowLeft className="h-3.5 w-3.5 group-hover:-translate-x-1 transition-transform" />
              <span>PORTFOLIO</span>
            </button>
            <span className="text-slate-dark">•</span>
            <div className="flex items-center gap-2 text-slate-lightest font-mono text-sm font-bold">
              <Sparkles className="h-4 w-4 text-teal" />
              <span>LEARNINGS</span>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-12 sm:px-12 lg:py-16">
        {/* Heading */}
        <section className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-lightest">
            Engineering Notes & System Learnings
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-slate">
            Random learnings, engineering notes, and deep-dives across systems, code, and anything I&apos;m exploring.
          </p>
        </section>

        {/* Search */}
        <section className="mb-8">
          <div className="relative">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search notes by title, topic, or keyword..."
              className="w-full rounded-lg border border-slate-dark/40 bg-navy-card/50 py-2.5 pl-10 pr-9 text-sm text-slate-lightest placeholder:text-slate/60 focus:border-teal/70 focus:bg-navy-card/80 focus:outline-none focus:ring-1 focus:ring-teal/50 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-2.5 text-slate hover:text-slate-lightest"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </section>

        {/* Notes List */}
        <section>
          {isLoading ? (
            <div className="divide-y divide-slate-dark/25 border-t border-slate-dark/25">
              {[0, 1, 2, 3, 4].map((idx) => (
                <div key={idx} className="py-6 animate-pulse flex flex-col sm:flex-row sm:gap-8">
                  <div className="sm:w-36 shrink-0 mb-2 sm:mb-0">
                    <div className="h-3.5 w-24 rounded bg-slate-dark/40" />
                  </div>
                  <div className="flex-1 space-y-2.5">
                    <div className="h-5 w-3/4 rounded bg-slate-dark/50" />
                    <div className="h-4 w-full rounded bg-slate-dark/30" />
                    <div className="h-4 w-2/3 rounded bg-slate-dark/30" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredArticles.length === 0 ? (
            <div className="rounded-lg border border-dashed border-slate-dark/50 p-12 text-center">
              <BookOpen className="mx-auto h-9 w-9 text-slate" />
              <h3 className="mt-4 text-base font-semibold text-slate-lightest">
                No matching notes found
              </h3>
              <p className="mt-1.5 text-sm text-slate">
                Try searching with different keywords.
              </p>
              <button
                onClick={() => setSearchQuery("")}
                className="mt-4 inline-flex items-center gap-2 rounded px-4 py-2 text-xs font-mono font-medium text-teal border border-teal/40 hover:bg-teal/10"
              >
                Clear Search
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-slate-dark/25 border-t border-b border-slate-dark/25">
              {filteredArticles.map((article) => (
                  <li key={article.slug}>
                    <article
                      onClick={() => onSelectArticle(article.slug)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          onSelectArticle(article.slug);
                        }
                      }}
                      className="group relative -mx-4 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8 rounded-lg px-4 py-6 hover:bg-navy-card/45 transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-teal"
                    >
                      {/* Left Meta Column: Date & Read Time */}
                      <div className="flex items-center gap-2 text-xs font-mono text-slate/80 sm:w-36 shrink-0">
                        <span>{article.date}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readTime}</span>
                      </div>

                      {/* Right Content Column: Title, Summary, Tags */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4">
                          <h2 className="text-base sm:text-lg font-semibold tracking-tight text-slate-lightest group-hover:text-teal transition-colors duration-200">
                            {article.title}
                          </h2>
                          <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate/60 group-hover:text-teal group-hover:translate-x-1 transition-all duration-200" />
                        </div>

                        <p className="mt-1.5 text-sm leading-relaxed text-slate line-clamp-2">
                          {article.summary}
                        </p>

                        {article.tags.length > 0 && (
                          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1">
                            {article.tags.slice(0, 4).map((tag) => (
                              <span
                                key={tag}
                                className="text-[11px] font-mono text-slate-light/70 group-hover:text-slate-light transition-colors"
                              >
                                #{tag}
                              </span>
                            ))}
                            {article.tags.length > 4 && (
                              <span className="text-[11px] font-mono text-slate/70">
                                +{article.tags.length - 4}
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </article>
                  </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
};
