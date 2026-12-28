import React, { useState, useEffect } from "react";
import { learningArticles, LearningArticle } from "../../data/learningsData";
import { learningsService } from "../../services/learningsService";
import { isSupabaseConfigured } from "../../lib/supabase";
import { LearningsList } from "./LearningsList";
import { LearningArticleView } from "./LearningArticleView";

interface LearningsPageProps {
  onBackToPortfolio: () => void;
  initialSlug?: string | null;
}

export const LearningsPage: React.FC<LearningsPageProps> = ({
  onBackToPortfolio,
  initialSlug,
}) => {
  const [articles, setArticles] = useState<LearningArticle[]>(() => {
    if (!isSupabaseConfigured()) return learningArticles;
    return learningsService.getCachedArticles() || learningArticles;
  });
  const [isLoading, setIsLoading] = useState<boolean>(() => {
    return isSupabaseConfigured() && learningsService.getCachedArticles() === null;
  });
  const [selectedSlug, setSelectedSlug] = useState<string | null>(initialSlug || null);

  // Load latest articles from Supabase / localStorage on mount
  useEffect(() => {
    let isMounted = true;
    learningsService
      .getAllLearnings()
      .then((data) => {
        if (isMounted && data && data.length > 0) {
          setArticles(data);
        }
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  // Sync with URL pathname (with legacy hash fallback)
  useEffect(() => {
    const parseLocation = () => {
      const path = window.location.pathname.replace(/\/+$/, "") || "/";
      if (path.startsWith("/learnings/")) {
        const slug = path.slice("/learnings/".length).trim();
        setSelectedSlug(slug ? decodeURIComponent(slug) : null);
        return;
      }
      if (path === "/learnings") {
        setSelectedSlug(null);
        return;
      }

      const hash = window.location.hash;
      if (hash.startsWith("#learnings/")) {
        const slug = hash.slice("#learnings/".length).trim();
        setSelectedSlug(slug ? decodeURIComponent(slug) : null);
      } else if (hash === "#learnings" || hash.startsWith("#learnings")) {
        setSelectedSlug(null);
      }
    };

    parseLocation();
    window.addEventListener("popstate", parseLocation);
    window.addEventListener("hashchange", parseLocation);
    return () => {
      window.removeEventListener("popstate", parseLocation);
      window.removeEventListener("hashchange", parseLocation);
    };
  }, []);

  const handleSelectArticle = (slug: string) => {
    setSelectedSlug(slug);
    const nextPath = `/learnings/${slug}`;
    if (window.location.pathname !== nextPath) {
      window.history.pushState(null, "", nextPath);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackToList = () => {
    setSelectedSlug(null);
    if (window.location.pathname !== "/learnings") {
      window.history.pushState(null, "", "/learnings");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentArticle: LearningArticle | undefined = selectedSlug
    ? articles.find((a) => a.slug === selectedSlug) ||
      learningArticles.find((a) => a.slug === selectedSlug)
    : undefined;

  if (selectedSlug && currentArticle) {
    return (
      <LearningArticleView
        article={currentArticle}
        onBack={handleBackToList}
        onSelectArticle={handleSelectArticle}
      />
    );
  }

  return (
    <LearningsList
      articles={articles}
      isLoading={isLoading}
      onSelectArticle={handleSelectArticle}
      onBackToPortfolio={onBackToPortfolio}
    />
  );
};
