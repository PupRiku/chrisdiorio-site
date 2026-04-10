export default function AuditionCaseStudy() {
  return (
    <article className="max-w-4xl mx-auto px-6 pt-36 pb-24">
      {/* ── HEADER ── */}
      <div className="mb-16">
        <p className="font-body text-(--cyan-accessible) text-sm font-medium tracking-widest uppercase mb-4">
          Case Study · UX Design
        </p>
        <h1 className="font-display font-bold text-4xl md:text-6xl text-(--text-primary) mb-6">
          Madison Audition Hub
        </h1>
        <p className="font-body text-xl text-(--text-secondary) leading-relaxed max-w-2xl mb-10">
          A UX capstone project reimagining how performers find auditions and
          how production teams manage them — from community research through
          high-fidelity prototype.
        </p>
        <div className="flex flex-wrap gap-2">
          {[
            'User Research',
            'Surveys',
            'User Interviews',
            'Competitive Analysis',
            'Personas',
            'Storyboarding',
            'Journey Mapping',
            'Wireframing',
            'Lo-Fi Prototype',
            'Hi-Fi Prototype',
            'Usability Testing',
          ].map((tag) => (
            <span
              key={tag}
              className="text-xs font-medium px-3 py-1 rounded-full border border-(--border) text-(--text-muted)"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* ── META ── */}
      <div className="grid md:grid-cols-3 gap-6 mb-16 p-6 rounded-2xl border border-(--border)">
        <div>
          <p className="font-body text-xs font-medium tracking-widest uppercase text-(--text-muted) mb-2">
            Role
          </p>
          <p className="font-body text-sm text-(--text-primary)">
            Solo UX Designer — Research through Prototype
          </p>
        </div>
        <div>
          <p className="font-body text-xs font-medium tracking-widest uppercase text-(--text-muted) mb-2">
            Context
          </p>
          <p className="font-body text-sm text-(--text-primary)">
            Capstone — UX Design Certificate, UW-Madison
          </p>
        </div>
        <div>
          <p className="font-body text-xs font-medium tracking-widest uppercase text-(--text-muted) mb-2">
            Tools
          </p>
          <p className="font-body text-sm text-(--text-primary)">
            Adobe XD · Paper prototyping · Community surveys
          </p>
        </div>
      </div>

      {/* ── OVERVIEW ── */}
      <section className="mb-16">
        <h2 className="font-display font-bold text-2xl text-(--text-primary) mb-6 pb-4 border-b border-(--border)">
          Overview
        </h2>
        <div className="space-y-4 font-body text-(--text-secondary) leading-relaxed">
          <p>
            Madison Audition Hub is a concept platform for centralizing audition
            discovery and registration in the Madison, WI theatre community. It
            serves two distinct user types: performers looking for their next
            role, and production teams trying to reach them.
          </p>
          <p>
            This was my capstone project for the University of
            Wisconsin&ndash;Madison&apos;s User Experience Design certificate
            program — a full end-to-end UX process from problem framing and
            community research through personas, wireframes, paper prototypes,
            and a high-fidelity interactive prototype in Adobe XD. It&apos;s
            also a project I plan to rebuild in Figma and bring closer to a real
            product.
          </p>
          <p>
            I came to this problem as someone who has spent years in the Madison
            theatre community as a stage manager and director. The frustration
            was personal — and that made the research all the more meaningful.
          </p>

          <div className="grid md:grid-cols-3 gap-4 my-8">
            {[
              {
                goal: 'Reduce time',
                desc: 'Cut the time it takes a theater company to create, post, and manage an audition event.',
              },
              {
                goal: 'Reach performers',
                desc: 'Deliver audition dates, times, and details to potential performers more comfortably and quickly than before.',
              },
              {
                goal: 'Streamline registration',
                desc: 'Make the audition process faster by reducing in-person registration needs.',
              },
            ].map((item) => (
              <div
                key={item.goal}
                className="p-5 rounded-xl border border-(--border) bg-(--surface)"
              >
                <p className="font-display font-bold text-sm text-brand-orange mb-2">
                  {item.goal}
                </p>
                <p className="font-body text-sm text-(--text-secondary) leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROBLEM ── */}
      <section className="mb-16">
        <h2 className="font-display font-bold text-2xl text-(--text-primary) mb-6 pb-4 border-b border-(--border)">
          The Problem
        </h2>
        <div className="space-y-4 font-body text-(--text-secondary) leading-relaxed">
          <p>
            It started with a comment overheard while stage managing a show. An
            auditioner said, frustrated: &quot;Why does it seem like the same
            people are at every audition?&quot; It was easy to assume that was
            just because some performers were more passionate or prolific — but
            as it turned out, actors genuinely weren&apos;t hearing about
            auditions. And production groups were struggling to attract new
            talent. The problem wasn&apos;t passion. It was access.
          </p>
          <p>
            The Madison theatre scene is active and passionate — but finding
            your way into it as a performer is harder than it should be.
            Audition announcements are scattered across Facebook groups,
            individual company websites, email lists, and word of mouth.
            There&apos;s no single place to look, and knowing which channels to
            monitor requires already being in the know.
          </p>
          <p>
            On the production side, the problem is the mirror image. Companies
            post wherever they can — their own website, Facebook, email lists —
            but there&apos;s no guarantee performers are watching those specific
            channels. Registration paperwork is still largely paper-based or ad
            hoc, with stage managers manually tracking who&apos;s read for which
            scenes in spreadsheets and notepads.
          </p>
          <p>
            The result: performers miss opportunities. Production teams spend
            unnecessary time on logistics. And the friction of the process adds
            stress to what should be an exciting creative pursuit.
          </p>

          <div className="my-8 p-6 rounded-2xl border-l-4 border-brand-purple bg-brand-purple/5">
            <p className="font-body text-xs font-medium tracking-widest uppercase text-brand-purple mb-3">
              How Might We
            </p>
            <p className="font-display font-bold text-xl text-(--text-primary)">
              How might we simplify the audition process to alleviate the stress
              and tedium performers feel when seeking performance opportunities
              in the Madison region?
            </p>
          </div>
        </div>
      </section>

      {/* ── RESEARCH ── */}
      <section className="mb-16">
        <h2 className="font-display font-bold text-2xl text-(--text-primary) mb-6 pb-4 border-b border-(--border)">
          Research & Discovery
        </h2>
        <div className="space-y-4 font-body text-(--text-secondary) leading-relaxed">
          <p>
            Research started with the community — a survey distributed to both
            performers and production teams to understand how each group
            currently navigates the audition landscape.
          </p>

          <div className="my-8 grid md:grid-cols-2 gap-4">
            <div className="p-6 rounded-xl border border-(--border) bg-(--surface)">
              <p className="font-display font-bold text-sm text-(--cyan-accessible) mb-3">
                Actors: Where do you find auditions?
              </p>
              <ol className="font-body text-sm text-(--text-secondary) space-y-1 list-decimal list-inside">
                <li>Facebook</li>
                <li>Theater Company&apos;s Website</li>
                <li>General Local Theater Website</li>
                <li>E-mail List / Word of Mouth</li>
              </ol>
            </div>
            <div className="p-6 rounded-xl border border-(--border) bg-(--surface)">
              <p className="font-display font-bold text-sm text-brand-orange mb-3">
                Productions: Where do you promote auditions?
              </p>
              <ol className="font-body text-sm text-(--text-secondary) space-y-1 list-decimal list-inside">
                <li>
                  E-mail List / Theater Location&apos;s Website / Word of Mouth
                </li>
                <li>
                  Theater Company&apos;s Website / General Local Theater Website
                </li>
                <li>Facebook</li>
              </ol>
            </div>
          </div>

          <p>
            The mismatch was immediately visible: actors go to Facebook first,
            but productions prioritize their own email lists and websites.
            Neither group is optimizing for where the other is looking.
          </p>

          <div className="my-6 space-y-3">
            {[
              '"Having a central location where ALL theater companies post announcements, and use consistently, would be ideal. That would be a monumental achievement if it were to come to fruition."',
              '"Duplicating info when auditioning for companies you have worked with before. I understand the purpose, but there has to be some mechanism to capture and keep the info so you don\'t have to reinvent the wheel."',
              '"Noting conflicts, especially if the rehearsal schedule starts a month or more after auditions."',
            ].map((quote, i) => (
              <blockquote
                key={i}
                className="pl-4 border-l-2 border-brand-purple/40 font-body text-sm text-(--text-secondary) italic"
              >
                {quote}
              </blockquote>
            ))}
          </div>

          <p>
            Three clear themes emerged: the need for a single centralized
            source, frustration with re-entering the same personal information
            for every audition, and the difficulty of managing scheduling
            conflicts across multiple productions.
          </p>
        </div>
      </section>

      {/* ── PERSONAS ── */}
      <section className="mb-16">
        <h2 className="font-display font-bold text-2xl text-(--text-primary) mb-6 pb-4 border-b border-(--border)">
          Define — Personas & User Types
        </h2>
        <div className="space-y-4 font-body text-(--text-secondary) leading-relaxed">
          <p>
            The research surfaced two fundamentally different users — not just
            different roles, but different mental models and goals. Designing
            for both in the same interface was the central design challenge.
          </p>

          <div className="my-8 grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl border border-brand-orange/30 bg-brand-orange/5">
              <p className="font-display font-bold text-lg text-brand-orange mb-2">
                Mark — The Actor
              </p>
              <p className="font-body text-sm text-(--text-secondary) leading-relaxed">
                Mark wants to audition, but won&apos;t act until he knows
                exactly where to go for reliable information. Once he finds a
                trusted source, he becomes very proactive with it. He discovered
                Madison&apos;s theatre scene by overhearing two actors talking
                about an upcoming audition — illustrating exactly how much the
                current system relies on being in the right place at the right
                time.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-brand-cyan/30 bg-brand-cyan/5">
              <p className="font-display font-bold text-lg text-(--cyan-accessible) mb-2">
                Alyssa — The Stage Manager
              </p>
              <p className="font-body text-sm text-(--text-secondary) leading-relaxed">
                When producing, Alyssa needs to make sure all bases are covered:
                posting to the company website, email lists, and Facebook, then
                managing RSVPs to estimate turnout. At auditions, she greets
                people, collects paperwork, and tracks who has read for which
                parts using Excel and a notepad. Her pain isn&apos;t finding
                auditions — it&apos;s the operational overhead of running them.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── IDEATE ── */}
      <section className="mb-16">
        <h2 className="font-display font-bold text-2xl text-(--text-primary) mb-6 pb-4 border-b border-(--border)">
          Ideate & Prototype
        </h2>
        <div className="space-y-4 font-body text-(--text-secondary) leading-relaxed">
          <h3 className="font-display font-bold text-lg text-(--text-primary) mt-6 mb-3">
            The Design Metaphor: Theatre Posters
          </h3>
          <p>
            Early sketches explored several directions — information-dense
            cards, fast pre-registration flows, grid-breaking layouts. But the
            idea that resonated most was grounding the design in a metaphor
            familiar to every theatre person: the poster.
          </p>
          <p>
            A theatre poster communicates three things immediately: an
            eye-catching image, the show&apos;s name, and the dates. That&apos;s
            exactly what an audition listing needs to do. The &quot;More
            Info&quot; button became the equivalent of walking past a poster,
            being intrigued, and stepping closer to read it. The metaphor shaped
            not just the visual design but the information hierarchy — image,
            title, dates first, details behind a tap.
          </p>

          <h3 className="font-display font-bold text-lg text-(--text-primary) mt-8 mb-3">
            Navigation Model
          </h3>
          <p>
            I designed a multilevel navigation model where each level contains
            its own stepwise flow, and every step has an escape hatch back to
            the landing page. This was important because audition registration
            involves discrete tasks — each with their own sub-steps — and users
            needed to feel oriented and able to bail out at any point without
            losing progress.
          </p>

          <h3 className="font-display font-bold text-lg text-(--text-primary) mt-8 mb-3">
            Three Core Task Flows
          </h3>
          <div className="grid md:grid-cols-3 gap-4 my-6">
            {[
              {
                title: 'Search & Pre-Register',
                desc: 'Browse listings, filter by show type, company, or location, view a listing, and submit a pre-registration form.',
                user: 'Performer',
              },
              {
                title: 'Save Form for Later',
                desc: 'During registration, save personal information to a profile so it pre-fills on future audition forms — no more reinventing the wheel.',
                user: 'Performer',
              },
              {
                title: 'Create an Audition Listing',
                desc: 'Post an audition to the hub, manage associated listings, and view relevant submission statistics.',
                user: 'Production Team',
              },
            ].map((flow) => (
              <div
                key={flow.title}
                className="p-5 rounded-xl border border-(--border) bg-(--surface)"
              >
                <p className="font-body text-xs font-medium tracking-widest uppercase text-(--text-muted) mb-2">
                  {flow.user}
                </p>
                <p className="font-display font-bold text-sm text-(--text-primary) mb-2">
                  {flow.title}
                </p>
                <p className="font-body text-xs text-(--text-secondary) leading-relaxed">
                  {flow.desc}
                </p>
              </div>
            ))}
          </div>

          <p>
            A key insight during Lo-Fi prototyping: I kept asking myself
            &quot;what can the user end up doing here?&quot; — a habit carried
            over from years as a QA tester. That instinct helped me identify
            edge cases and escape paths early, before they became expensive to
            fix in a higher-fidelity prototype.
          </p>

          <div className="my-8 p-6 rounded-2xl border border-(--border) bg-(--surface) flex items-center justify-between flex-wrap gap-4">
            <div>
              <p className="font-display font-bold text-sm text-(--text-primary) mb-1">
                Full Process Documentation
              </p>
              <p className="font-body text-xs text-(--text-muted)">
                Storyboards, sketches, wireframes, Lo-Fi and Hi-Fi prototypes,
                and usability findings — all documented in the processbook.
              </p>
            </div>
            <a
              href="/madison-audition-hub-processbook.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-purple text-white font-body text-sm font-medium hover:bg-brand-purple/90 transition-colors whitespace-nowrap"
            >
              View Processbook →
            </a>
          </div>
        </div>
      </section>

      {/* ── USABILITY TESTING ── */}
      <section className="mb-16">
        <h2 className="font-display font-bold text-2xl text-(--text-primary) mb-6 pb-4 border-b border-(--border)">
          Usability Testing
        </h2>
        <div className="space-y-4 font-body text-(--text-secondary) leading-relaxed">
          <p>
            Usability testing covered both performer and production team flows,
            with participants walking through pre-registration and listing
            creation tasks. The results were largely positive — but surfaced two
            significant issues that drove meaningful design changes.
          </p>

          <h3 className="font-display font-bold text-lg text-(--text-primary) mt-8 mb-3">
            Finding 1: Filtering logic was invisible
          </h3>
          <p>
            The original design used numbers on each listing to indicate how
            many search criteria it matched. Testers completely missed it. The
            numbers didn&apos;t communicate their meaning without explanation,
            and the filters themselves were visually too large and bold —
            drawing the eye away from the listings they were meant to clarify.
          </p>
          <p>
            The fix: simplified to two clearly labeled rows — &quot;Exact
            Match&quot; and &quot;Partial Match&quot; — simpler, scannable, and
            immediately understandable. The animated re-sorting idea from
            ideation was noted as worth revisiting in future testing.
          </p>

          <h3 className="font-display font-bold text-lg text-(--text-primary) mt-8 mb-3">
            Finding 2: Registration forms felt overwhelming
          </h3>
          <p>
            Both testers noted that the form pages felt &quot;busy.&quot; The
            sidebar displaying show information was competing for visual
            attention with the form fields themselves.
          </p>
          <p>
            The fix: moved the show info sidebar to the top of the page and made
            it collapsible. Users who need context can expand it; users ready to
            fill out the form can collapse it and focus.
          </p>

          <h3 className="font-display font-bold text-lg text-(--text-primary) mt-8 mb-3">
            Bonus finding: Recommendations
          </h3>
          <p>
            One tester suggested using a performer&apos;s past audition history
            to recommend similar upcoming auditions. This wasn&apos;t in scope,
            but it&apos;s a strong signal: users were already thinking about the
            platform as a persistent relationship, not a one-time tool.
            That&apos;s a meaningful validation of the &quot;save your
            info&quot; concept.
          </p>
        </div>
      </section>

      {/* ── FINAL DESIGN ── */}
      <section className="mb-16">
        <h2 className="font-display font-bold text-2xl text-(--text-primary) mb-6 pb-4 border-b border-(--border)">
          Final Design & Reflection
        </h2>
        <div className="space-y-4 font-body text-(--text-secondary) leading-relaxed">
          <p>
            The final Hi-Fi prototype in Adobe XD captured all three task flows
            with full interactivity. The landing page showed a personalized
            greeting and a grid of real Madison productions — Cabaret, Gruesome
            Playground Injuries, Small Mouth Sounds, A Chorus Line — making the
            prototype feel immediately grounded in the actual community it was
            designed for. Testers described the overall experience as clean,
            navigable, and easy to understand.
          </p>
          <p>
            What the prototype also revealed was how many open questions a real
            product would need to answer. How does account creation work? How
            does a user get affiliated with a production company? Who authorizes
            that affiliation? These weren&apos;t failures of the design — they
            were the natural result of going deep enough into the problem to
            find its real edges. The more questions you answer, the more
            questions need answering. And that&apos;s a sign you&apos;re
            actually solving something real.
          </p>
          <p>
            This project is one I intend to return to. The Madison theatre
            community is real, the problem is real, and I now have the technical
            skills to build it — not just prototype it. A Figma rebuild and
            eventually a working Next.js implementation are both on the roadmap.
          </p>

          <div className="my-8 p-6 rounded-2xl border-l-4 border-brand-orange bg-brand-orange/5">
            <p className="font-body text-sm text-(--text-secondary) leading-relaxed italic">
              This capstone taught me that a UX process isn&apos;t just a set of
              deliverables — it&apos;s a way of thinking. Every sketch, every
              test, every tester&apos;s confused face is data. And the
              willingness to let that data change your design, even when you
              were proud of what you had, is what separates good UX from
              decoration.
            </p>
          </div>
        </div>
      </section>
    </article>
  );
}
