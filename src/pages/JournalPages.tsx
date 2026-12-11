import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Search, CheckCircle2 } from 'lucide-react';
import { JOURNAL_ARTICLES, JournalArticle } from '../data/clinicData';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { AppointmentSection } from '../components/AppointmentSection';

const CATEGORIES = [
  'All Articles',
  'Dog Healthcare',
  'Cat Healthcare',
  'Vaccination',
  'Nutrition',
  'Preventive Care',
  'Veterinary Advice',
] as const;

interface JournalPageProps {
  onNavigate: (path: string) => void;
}

export function JournalPage({ onNavigate }: JournalPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Articles');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = JOURNAL_ARTICLES.filter((article) => {
    const matchesCategory =
      selectedCategory === 'All Articles' || article.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      article.title.toLowerCase().includes(q) ||
      article.excerpt.toLowerCase().includes(q) ||
      article.category.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  return (
    <div>
      <section className="bg-midnight text-porcelain py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-6">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs sm:text-sm font-medium text-pistachio">
              Veterinary Knowledge Centre
            </p>
            <h1 className="font-display font-bold text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] tracking-tight text-porcelain">
              The Pet Health{' '}
              <span className="font-serif italic font-normal text-pistachio">Journal.</span>
            </h1>
            <p className="text-base sm:text-lg text-porcelain/85 leading-relaxed">
              Practical, veterinarian-written guidance on preventive bloodwork, feline comfort,
              dental care, nutrition, and urgent triage cues.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2">
            {/* Interactive Category Filter Buttons */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    selectedCategory === category
                      ? 'bg-terracotta text-ink font-semibold'
                      : 'bg-midnight-deep text-porcelain/85 border border-porcelain/15 hover:text-porcelain'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-72 shrink-0">
              <Search
                className="w-4 h-4 text-porcelain/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search health topics..."
                aria-label="Search journal articles"
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-midnight-deep border border-porcelain/20 text-sm text-porcelain placeholder:text-porcelain/50 focus:border-pistachio focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-porcelain py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          {filtered.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-midnight/12">
              <p className="font-display font-bold text-xl text-midnight">
                No matching articles found
              </p>
              <p className="text-sm text-ink-muted mt-1">
                Try clearing your search or selecting another veterinary topic.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All Articles');
                  setSearchQuery('');
                }}
                className="mt-5 px-4 py-2 rounded-lg bg-midnight text-porcelain text-xs font-semibold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filtered.map((article) => (
                <article
                  key={article.slug}
                  onClick={() => onNavigate(`/journal/${article.slug}`)}
                  className="group cursor-pointer rounded-2xl bg-white border border-midnight/12 overflow-hidden flex flex-col justify-between hover:border-midnight/35 transition-colors"
                >
                  <div>
                    <div className="aspect-[16/10] overflow-hidden bg-aqua">
                      <ImageWithFallback
                        src={article.image}
                        alt={article.imageAlt}
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                      />
                    </div>
                    <div className="p-6 space-y-3">
                      <p className="text-xs text-ink-muted">
                        {article.category} · {article.publishedDate} · {article.readingTime}
                      </p>
                      <h2 className="font-display font-bold text-xl leading-snug text-midnight group-hover:text-terracotta-dark transition-colors">
                        {article.title}
                      </h2>
                      <p className="text-sm text-ink/80 leading-relaxed">{article.excerpt}</p>
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-midnight/10 flex items-center justify-between text-xs">
                    <span className="text-ink-muted font-medium">{article.authorName}</span>
                    <span className="font-semibold text-midnight inline-flex items-center gap-1">
                      Explore Article
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

interface ArticleDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function ArticleDetailPage({ slug, onNavigate }: ArticleDetailPageProps) {
  const article: JournalArticle | undefined = JOURNAL_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return (
      <section className="bg-porcelain py-24 text-center px-5">
        <h1 className="font-display font-bold text-3xl text-midnight">Article Not Found</h1>
        <button
          type="button"
          onClick={() => onNavigate('/journal')}
          className="mt-6 px-5 py-2.5 rounded-lg bg-midnight text-porcelain text-sm font-semibold cursor-pointer"
        >
          Back to Pet Health Journal
        </button>
      </section>
    );
  }

  return (
    <div>
      <article className="bg-porcelain py-12 sm:py-16">
        <div className="max-w-[920px] mx-auto px-5 sm:px-8">
          <button
            type="button"
            onClick={() => onNavigate('/journal')}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-midnight hover:text-terracotta-dark mb-8 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            All Journal Articles
          </button>

          <p className="text-xs sm:text-sm text-ink-muted mb-3">
            {article.category} · {article.publishedDate} · {article.readingTime}
          </p>

          <h1 className="font-display font-bold text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] tracking-tight text-midnight mb-5">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-midnight/12 mb-8">
            <div>
              <button
                type="button"
                onClick={() => onNavigate(`/doctors/${article.authorSlug}`)}
                className="font-display font-semibold text-sm text-midnight hover:text-terracotta-dark cursor-pointer"
              >
                {article.authorName}
              </button>
              <p className="text-xs text-ink-muted">{article.authorRole}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/book')}
              className="px-4 py-2 rounded-lg bg-terracotta text-ink text-xs font-semibold hover:bg-midnight hover:text-porcelain transition-colors cursor-pointer"
            >
              Ask a Vet About This Topic
            </button>
          </div>

          <div className="rounded-2xl overflow-hidden aspect-[16/9] mb-10 border border-midnight/10 bg-aqua">
            <ImageWithFallback
              src={article.image}
              alt={article.imageAlt}
              className="w-full h-full object-cover"
            />
          </div>

          <p className="font-serif italic text-xl sm:text-2xl text-midnight leading-relaxed mb-8">
            {article.excerpt}
          </p>

          {/* Key Clinical Takeaways */}
          <div className="bg-aqua/55 rounded-2xl p-6 sm:p-8 border border-midnight/12 mb-10 space-y-3">
            <h2 className="font-display font-bold text-lg text-midnight">Key Clinical Takeaways</h2>
            <ul className="space-y-2.5">
              {article.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm sm:text-base text-ink">
                  <CheckCircle2
                    className="w-4 h-4 text-terracotta-dark shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Article Body Sections */}
          <div className="space-y-8">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="font-display font-bold text-2xl text-midnight">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-base text-ink/85 leading-[1.75]">
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </article>

      <AppointmentSection compactTopPadding />
    </div>
  );
}
