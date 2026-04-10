import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import CaseStudyCard from '@/components/CaseStudyCard';

export default function Home() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="min-h-screen flex items-center pt-16">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <div className="max-w-3xl">
            <p className="font-body text-(--cyan-accessible) text-sm font-medium tracking-widest uppercase mb-6 opacity-0 animate-fade-up">
              Hey, I&apos;m Chris Diorio
            </p>
            <h1 className="font-display font-extrabold text-5xl md:text-7xl leading-[1.05] text-(--text-primary) mb-8 opacity-0 animate-fade-up animate-delay-100">
              Product thinker.{' '}
              <span className="text-gradient">Human-centered</span> builder.
            </h1>
            <p className="font-body text-lg text-(--text-secondary) leading-relaxed mb-10 max-w-2xl opacity-0 animate-fade-up animate-delay-200">
              I build software that people actually want to use — leading
              products from discovery through launch, grounded in user research
              and driven by data. Based in Madison, WI. Open to relocation.
            </p>
            <div className="flex flex-wrap gap-4 opacity-0 animate-fade-up animate-delay-300">
              <Link
                href="/work"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-orange text-white font-body font-semibold text-sm hover:bg-brand-orange/90 transition-colors"
              >
                View my work <ArrowRight size={16} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-(--border) text-(--text-primary) font-body font-semibold text-sm hover:border-brand-cyan hover:text-(--cyan-accessible) transition-colors"
              >
                Get in touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── CASE STUDIES ── */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="font-body text-(--cyan-accessible) text-sm font-medium tracking-widest uppercase mb-2">
              Selected Work
            </p>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-(--text-primary)">
              Case Studies
            </h2>
          </div>
          <Link
            href="/work"
            className="hidden md:flex items-center gap-2 text-sm font-medium text-(--text-muted) hover:text-brand-orange transition-colors"
          >
            All work <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <CaseStudyCard
            href="/work/new-student-todo-list"
            title="New Student To-Do List"
            subtitle="Designed and shipped a personalized onboarding portal for incoming UW–Madison students — from steering committee to launch."
            tags={['Product Management', 'UX Research', 'Higher Ed']}
            metric="13,000+"
            metricLabel="students in year one"
            color="#C16200"
          />
          <CaseStudyCard
            href="/work/audition-registration"
            title="Madison Audition Hub"
            subtitle="A UX capstone project reimagining the audition process for actors, stage managers, and production teams."
            tags={['UX Design', 'Research', 'Prototyping']}
            color="#40356F"
          />
        </div>
      </section>

      {/* ── PHILOSOPHY STRIP ── */}
      <section className="border-y border-(--border) bg-(--surface)">
        <div className="max-w-6xl mx-auto px-6 py-16 text-center">
          <blockquote className="font-display font-bold text-2xl md:text-3xl text-(--text-primary) max-w-2xl mx-auto">
            &ldquo;Build <span className="text-brand-orange">with</span>
            &nbsp;your users, not just{' '}
            <span className="text-brand-orange">for</span>
            &nbsp;them.&rdquo;
          </blockquote>
        </div>
      </section>
    </>
  );
}
