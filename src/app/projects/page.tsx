import ProjectCard from '@/components/ProjectCard';

const projects = [
  {
    title: 'IMLBB Telegram Bot',
    description:
      'Real-time Facebook to Telegram mirroring bot with 3-layer deduplication across two source pages. Live in production serving the IML/IMBB community.',
    tags: ['Node.js', 'Facebook API', 'Telegram API', 'Railway'],
    githubUrl: 'https://github.com/PupRiku/imlbb-telegram-bot',
    status: 'live' as const,
  },
  {
    title: 'William Walker Montgomerie — Website',
    description:
      'Commissioned portfolio site for a working playwright. Showcases 20+ published plays, CV, and a rights inquiry form with reCAPTCHA.',
    tags: ['Next.js', 'TypeScript', 'Vercel'],
    githubUrl: 'https://github.com/PupRiku/will-walker-website',
    liveUrl: 'https://www.willwalkermontgomeriewrites.com',
    status: 'live' as const,
  },
  {
    title: 'D&D Smart Wiki',
    description:
      'AI-powered campaign wiki generator. Paste a session transcript and get structured wiki entries for characters, locations, items, and lore. Migrating to Claude API.',
    tags: ['Next.js', 'TypeScript', 'Prisma', 'Anthropic Claude'],
    githubUrl: 'https://github.com/PupRiku/dnd-smart-wiki',
    status: 'in-development' as const,
  },
  {
    title: 'FoundryVTT SURGE!',
    description:
      'Full Foundry VTT system implementation for the SURGE! TTRPG — custom dice mechanics, automated conditions, character creation pipeline, and spellcasting.',
    tags: ['JavaScript', 'Handlebars', 'Foundry VTT'],
    githubUrl: 'https://github.com/PupRiku/FoundryVTT-Surge',
    status: 'pre-release' as const,
  },
];

export default function ProjectsPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 pt-32 pb-24">
      <p className="font-body text-(--cyan-accessible) text-sm font-medium tracking-widest uppercase mb-4">
        Open Source & Side Projects
      </p>
      <h1 className="font-display font-bold text-4xl md:text-5xl text-(--text-primary) mb-4">
        Projects
      </h1>
      <p className="font-body text-(--text-secondary) text-lg max-w-2xl mb-16">
        Things I&apos;ve built, shipped, and am actively working on. Mostly
        tools that scratch a real itch — for communities I&apos;m part of,
        problems I&apos;ve lived, and technologies I want to understand deeply.
      </p>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </div>
  );
}
