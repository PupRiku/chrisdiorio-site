import { ExternalLink } from 'lucide-react';

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
  status: 'live' | 'in-development' | 'pre-release';
}

export default function ProjectCard({
  title,
  description,
  tags,
  githubUrl,
  liveUrl,
  status,
}: ProjectCardProps) {
  const statusConfig = {
    live: {
      label: 'Live',
      color: 'text-green-400 bg-green-400/10 border-green-400/20',
    },
    'in-development': {
      label: 'In Development',
      color: 'text-(--cyan-accessible) bg-brand-cyan/10 border-brand-cyan/20',
    },
    'pre-release': {
      label: 'Pre-release',
      color: 'text-brand-orange bg-brand-orange/10 border-brand-orange/20',
    },
  };

  return (
    <div className="group rounded-2xl border border-(--border) bg-(--surface) p-6 transition-all duration-300 hover:border-brand-purple hover:-translate-y-1">
      <div className="flex items-start justify-between mb-4">
        <span
          className={`text-xs font-medium px-2.5 py-1 rounded-full border ${statusConfig[status].color}`}
        >
          {statusConfig[status].label}
        </span>
        <div className="flex gap-3">
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-(--text-muted) hover:text-(--cyan-accessible) transition-colors text-xs font-medium font-body"
            aria-label="GitHub"
          >
            GitHub
          </a>
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-(--text-muted) hover:text-(--cyan-accessible) transition-colors"
              aria-label="Live site"
            >
              <ExternalLink size={18} />
            </a>
          )}
        </div>
      </div>

      <h3 className="font-display font-bold text-lg text-(--text-primary) mb-2 group-hover:text-(--cyan-accessible) transition-colors">
        {title}
      </h3>
      <p className="font-body text-sm text-(--text-secondary) leading-relaxed mb-4">
        {description}
      </p>

      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-2.5 py-1 rounded-md bg-(--bg) text-(--text-muted) border border-(--border)"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
