import CaseStudyCard from '@/components/CaseStudyCard';

export default function WorkPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 pt-36 pb-24">
      <p className="font-body text-(--cyan-accessible) text-sm font-medium tracking-widest uppercase mb-4">
        Case Studies
      </p>
      <h1 className="font-display font-bold text-4xl md:text-5xl text-(--text-primary) mb-4">
        Selected Work
      </h1>
      <p className="font-body text-(--text-secondary) text-lg max-w-2xl mb-16">
        A look at how I approach product problems — from research and framing
        through decisions, tradeoffs, and outcomes.
      </p>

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
    </div>
  );
}
