"use client";

import { useMemo, useState } from "react";
import { ChevronDown, Search, X } from "lucide-react";
import { FAQ_CATEGORIES } from "@/lib/faq";

export function FaqAccordion() {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [openId, setOpenId] = useState<string | null>(
    FAQ_CATEGORIES[0]?.items[0]?.id ?? null
  );

  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return FAQ_CATEGORIES.filter(
      (cat) => selectedCategory === "ALL" || cat.code === selectedCategory
    )
      .map((cat) => ({
        ...cat,
        items: query
          ? cat.items.filter(
              (item) =>
                item.question.toLowerCase().includes(query) ||
                item.answer.toLowerCase().includes(query)
            )
          : cat.items,
      }))
      .filter((cat) => cat.items.length > 0);
  }, [selectedCategory, searchQuery]);

  const visibleCount = filteredCategories.reduce(
    (sum, cat) => sum + cat.items.length,
    0
  );

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <div className="space-y-8">
      <div className="space-y-4 rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <input
              type="search"
              aria-label="Search frequently asked questions"
              placeholder="Search questions (e.g. INR, domain, WhatsApp, revisions, AI)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-10 w-full rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-page)] pl-10 pr-9 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/25"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear FAQ search"
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-[4px] p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              </button>
            )}
          </div>
          <span className="font-mono text-[12px] tabular-nums text-[var(--text-muted)]">
            Showing {visibleCount} questions
          </span>
        </div>

        <div
          role="group"
          aria-label="Filter FAQ by category"
          className="flex flex-wrap gap-1.5"
        >
          <button
            type="button"
            onClick={() => setSelectedCategory("ALL")}
            aria-pressed={selectedCategory === "ALL"}
            className={`inline-flex h-8 items-center rounded-[6px] px-3 text-[12px] font-medium transition-colors duration-150 ${
              selectedCategory === "ALL"
                ? "bg-[var(--bg-dark)] text-[var(--bg-page)]"
                : "border border-[var(--border-hairline)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            }`}
          >
            All Categories
          </button>
          {FAQ_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.code;
            return (
              <button
                key={cat.code}
                type="button"
                onClick={() => setSelectedCategory(cat.code)}
                aria-pressed={active}
                className={`inline-flex h-8 items-center gap-1.5 rounded-[6px] px-3 text-[12px] font-medium transition-colors duration-150 ${
                  active
                    ? "bg-[var(--bg-dark)] text-[var(--bg-page)]"
                    : "border border-[var(--border-hairline)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                <span className="font-mono text-[11px] opacity-75">
                  {cat.code}
                </span>
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {filteredCategories.length === 0 ? (
        <div className="rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-8 text-center">
          <p className="text-[16px] font-medium text-[var(--text-primary)]">
            No matching questions found
          </p>
          <p className="mt-1 text-[14px] text-[var(--text-secondary)]">
            Clear your search or filter to view all 45 questions, or contact us
            directly.
          </p>
        </div>
      ) : (
        <div className="space-y-10">
          {filteredCategories.map((category) => (
            <section
              key={category.code}
              aria-labelledby={`faq-cat-${category.code}`}
            >
              <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] pb-3">
                <span className="font-mono text-[12px] font-medium text-[var(--accent)]">
                  Category {category.code}
                </span>
                <h2
                  id={`faq-cat-${category.code}`}
                  className="text-[19px] font-semibold tracking-[-0.01em] text-[var(--text-primary)]"
                >
                  {category.title}
                </h2>
                <span className="ml-auto font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                  {category.items.length} questions
                </span>
              </div>

              <div className="mt-4 divide-y divide-[var(--border-hairline)] rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)]">
                {category.items.map((item) => {
                  const isOpen = openId === item.id;
                  return (
                    <div key={item.id}>
                      <h3>
                        <button
                          type="button"
                          onClick={() => toggleItem(item.id)}
                          aria-expanded={isOpen}
                          aria-controls={`faq-answer-${item.id}`}
                          id={`faq-button-${item.id}`}
                          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-medium text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--bg-raised)]/40 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent)] sm:px-6"
                        >
                          <span className="flex items-baseline gap-3">
                            <span className="font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                              {String(item.number).padStart(2, "0")}
                            </span>
                            <span>{item.question}</span>
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-200 ease-[var(--ease-studio)] ${
                              isOpen ? "rotate-180 text-[var(--accent)]" : ""
                            }`}
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </button>
                      </h3>
                      {isOpen && (
                        <div
                          id={`faq-answer-${item.id}`}
                          role="region"
                          aria-labelledby={`faq-button-${item.id}`}
                          className="border-t border-[var(--border-hairline)] bg-[var(--bg-page)]/50 px-5 py-4 pl-12 text-[15px] leading-7 text-[var(--text-secondary)] sm:px-6 sm:pl-14"
                        >
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
