export default function Footer() {
  return (
    <footer className="border-t border-(--border) mt-24">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-body text-sm text-(--text-muted)">
          © {new Date().getFullYear()} Chris Diorio. Built with Next.js &
          Tailwind.
        </p>
        <div className="flex gap-6">
          <a
            href="https://www.linkedin.com/in/cdiorio"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-sm text-(--text-muted) hover:text-brand-orange transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/PupRiku"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-sm text-(--text-muted) hover:text-brand-orange transition-colors"
          >
            GitHub
          </a>
          <a
            href="mailto:chris.diorio12@gmail.com"
            className="font-body text-sm text-(--text-muted) hover:text-brand-orange transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
