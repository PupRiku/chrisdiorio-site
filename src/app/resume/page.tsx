import { Download } from 'lucide-react';

export default function ResumePage() {
  return (
    <div className="max-w-4xl mx-auto px-6 pt-36 pb-24">
      <div className="flex items-start justify-between mb-12 flex-wrap gap-4">
        <div>
          <p className="font-body text-(--cyan-accessible) text-sm font-medium tracking-widest uppercase mb-4">
            Resume
          </p>
          <h1 className="font-display font-bold text-4xl md:text-5xl text-(--text-primary)">
            Chris Diorio
          </h1>
        </div>
        <a
          href="/chris_diorio_resume.pdf"
          download
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-orange text-white font-body font-semibold text-sm hover:bg-brand-orange/90 transition-colors"
        >
          <Download size={16} /> Download PDF
        </a>
      </div>

      <div className="rounded-2xl border border-(--border) bg-(--surface) overflow-hidden">
        <iframe
          src="/chris_diorio_resume.pdf"
          className="w-full h-225"
          title="Chris Diorio Resume"
        />
      </div>

      <p className="font-body text-sm text-(--text-muted) mt-4 text-center">
        Having trouble viewing?{' '}
        <a
          href="/chris_diorio_resume.pdf"
          download
          className="text-brand-orange hover:underline"
        >
          Download the PDF directly.
        </a>
      </p>
    </div>
  );
}
