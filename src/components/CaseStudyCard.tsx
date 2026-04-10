import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface CaseStudyCardProps {
  href: string;
  title: string;
  subtitle: string;
  tags: string[];
  metric?: string;
  metricLabel?: string;
  color?: string;
}

export default function CaseStudyCard({
  href,
  title,
  subtitle,
  tags,
  metric,
  metricLabel,
  color = '#C16200',
}: CaseStudyCardProps) {
  return (
    <Link href={href} className="group block">
      <div className="relative overflow-hidden rounded-2xl border border-(--border) bg-(--surface) p-8 transition-all duration-300 hover:border-brand-orange hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-orange/10">
        <div
          className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
          style={{ backgroundColor: color }}
        />
        <div className="flex flex-wrap gap-2 mb-6">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-medium px-3 py-1 rounded-full border border-(--border) text-(--text-muted)"
            >
              {tag}
            </span>
          ))}
        </div>
        <h3 className="font-display font-bold text-2xl text-(--text-primary) mb-2 group-hover:text-brand-orange transition-colors">
          {title}
        </h3>
        <p className="font-body text-(--text-secondary) text-sm leading-relaxed mb-6">
          {subtitle}
        </p>
        {metric && (
          <div className="mb-6">
            <span className="font-display font-bold text-3xl text-(--cyan-accessible)">
              {metric}
            </span>
            {metricLabel && (
              <span className="font-body text-sm text-(--text-muted) ml-2">
                {metricLabel}
              </span>
            )}
          </div>
        )}
        <div className="flex items-center gap-2 text-sm font-medium text-brand-orange group-hover:gap-3 transition-all">
          Read case study <ArrowRight size={16} />
        </div>
      </div>
    </Link>
  );
}
