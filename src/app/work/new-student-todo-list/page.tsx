export default function NSTDLCaseStudy() {
  return (
    <article className="max-w-4xl mx-auto px-6 pt-36 pb-24">
      {/* ── HEADER ── */}
      <div className="mb-16">
        <p className="font-body text-(--cyan-accessible) text-sm font-medium tracking-widest uppercase mb-4">
          Case Study · Product Management
        </p>
        <h1 className="font-display font-bold text-4xl md:text-6xl text-(--text-primary) mb-6">
          New Student To-Do List
        </h1>
        <p className="font-body text-xl text-(--text-secondary) leading-relaxed max-w-2xl mb-10">
          How I led a cross-functional team to design, build, and ship a
          personalized onboarding portal for incoming UW-Madison students — from
          blank whiteboard to 13,000+ users.
        </p>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 p-8 rounded-2xl bg-(--surface) border border-(--border)">
          <div>
            <p className="font-display font-bold text-3xl text-(--cyan-accessible)">
              13,000+
            </p>
            <p className="font-body text-sm text-(--text-muted) mt-1">
              Users in year one at scale
            </p>
          </div>
          <div>
            <p className="font-display font-bold text-3xl text-brand-orange">
              98%
            </p>
            <p className="font-body text-sm text-(--text-muted) mt-1">
              Adoption among enrolled students
            </p>
          </div>
          <div>
            <p className="font-display font-bold text-3xl text-(--text-primary)">
              10+
            </p>
            <p className="font-body text-sm text-(--text-muted) mt-1">
              Campus departments aligned
            </p>
          </div>
        </div>
      </div>

      {/* ── META ── */}
      <div className="grid md:grid-cols-3 gap-6 mb-16 p-6 rounded-2xl border border-(--border)">
        <div>
          <p className="font-body text-xs font-medium tracking-widest uppercase text-(--text-muted) mb-2">
            Role
          </p>
          <p className="font-body text-sm text-(--text-primary)">
            Product Manager / Steering Committee Chair
          </p>
        </div>
        <div>
          <p className="font-body text-xs font-medium tracking-widest uppercase text-(--text-muted) mb-2">
            Timeline
          </p>
          <p className="font-body text-sm text-(--text-primary)">
            2018 - 2020 (launch); ongoing iteration
          </p>
        </div>
        <div>
          <p className="font-body text-xs font-medium tracking-widest uppercase text-(--text-muted) mb-2">
            Team
          </p>
          <p className="font-body text-sm text-(--text-primary)">
            4-8 developers, 10+ campus stakeholder departments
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
            The New Student To-Do List is a personalized onboarding portal for
            incoming University of Wisconsin-Madison students. It surfaces the
            tasks that matter most to each individual student and guides them
            through completing everything they need to do before and during
            their first year on campus.
          </p>
          <p>
            I chaired the steering committee that created it, led the product
            from concept to launch, and continue to drive its iterative
            development today. It launched in spring 2020 with approximately
            1,000 users and has grown to serve 13,000+ students annually, with a
            98% adoption rate among students who actually enroll.
          </p>
        </div>
      </section>

      {/* ── PROBLEM ── */}
      <section className="mb-16">
        <h2 className="font-display font-bold text-2xl text-(--text-primary) mb-6 pb-4 border-b border-(--border)">
          The Problem
        </h2>
        <div className="space-y-4 font-body text-(--text-secondary) leading-relaxed">
          <p>
            UW–Madison is a large, decentralized research university. For
            incoming students, that decentralization creates a real problem: the
            information, requirements, and tasks they need to complete before
            arriving on campus come from a dozen different offices, through a
            dozen different channels — emails, PDFs, portal announcements,
            department websites, and word of mouth.
          </p>
          <p>
            The result was information overload and anxiety. Students were
            missing critical deadlines not because they didn&apos;t care, but
            because they were drowning. The volume of communication during the
            summer months was overwhelming, and there was no single place that
            brought it all together.
          </p>

          {/* HMW callout */}
          <div className="my-8 p-6 rounded-2xl border-l-4 border-brand-orange bg-brand-orange/5">
            <p className="font-body text-xs font-medium tracking-widest uppercase text-brand-orange mb-3">
              How Might We
            </p>
            <p className="font-display font-bold text-xl text-(--text-primary)">
              How might we make it easier for students to make sense of and make
              the most of their first year experience in a personalized,
              seamless, and supportive fashion?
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
            Before designing anything, we needed to understand the full picture
            of the student experience — and the operational landscape across
            campus. Discovery involved three primary methods:
          </p>

          <div className="grid md:grid-cols-3 gap-4 my-8">
            {[
              {
                label: 'Student Interviews',
                description:
                  'Conversations with incoming and recently-enrolled students to understand where confusion, anxiety, and missed tasks were actually happening.',
              },
              {
                label: 'Stakeholder Interviews',
                description:
                  'Sessions with representatives from 10+ campus departments to understand what each office needed students to complete, and when.',
              },
              {
                label: 'Journey Mapping',
                description:
                  'Mapped the full student journey from acceptance letter through end of first year, with campus partners, to identify gaps and redundancies.',
              },
            ].map((method) => (
              <div
                key={method.label}
                className="p-5 rounded-xl border border-(--border) bg-(--surface)"
              >
                <p className="font-display font-bold text-sm text-(--cyan-accessible) mb-2">
                  {method.label}
                </p>
                <p className="font-body text-sm text-(--text-secondary) leading-relaxed">
                  {method.description}
                </p>
              </div>
            ))}
          </div>

          <p>
            The journey mapping exercise was particularly illuminating. By
            walking through the student experience alongside representatives
            from Admissions, Financial Aid, Housing, Health Services, the
            Registrar, and others, we were able to see — for the first time as a
            group — just how many parallel communication streams were hitting
            students simultaneously. It created shared ownership of the problem
            in a way that made alignment much easier later.
          </p>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="mb-16">
        <h2 className="font-display font-bold text-2xl text-(--text-primary) mb-6 pb-4 border-b border-(--border)">
          Process & Key Decisions
        </h2>
        <div className="space-y-4 font-body text-(--text-secondary) leading-relaxed">
          <p>
            With the problem defined and stakeholders aligned on the need, we
            moved into building — but not before working through some genuinely
            hard product decisions.
          </p>

          <h3 className="font-display font-bold text-lg text-(--text-primary) mt-8 mb-3">
            Decision 1: What earns a spot on the list?
          </h3>
          <p>
            Every department had tasks they wanted included. If we said yes to
            everything, we&apos;d recreate the exact problem we were trying to
            solve — just in a new container. We established clear criteria: a
            task had to be action-oriented, time-sensitive, and have a
            meaningful consequence if missed. This framework became the filter
            for every inclusion debate throughout the project.
          </p>

          <h3 className="font-display font-bold text-lg text-(--text-primary) mt-8 mb-3">
            Decision 2: Defining MVP scope
          </h3>
          <p>
            With 10+ departments eager to participate, scoping the MVP was
            critical. We prioritized tasks that affected the widest population
            of students first, and sequenced department onboarding to allow us
            to learn from each cohort before adding complexity. Getting
            something real in front of students quickly — even if incomplete —
            was more valuable than a perfect product that launched a year later.
          </p>

          <h3 className="font-display font-bold text-lg text-(--text-primary) mt-8 mb-3">
            Decision 3: The enrollment confirmation gate
          </h3>
          <p>
            This was the sharpest stakeholder tension of the project. The Office
            of Admissions wanted every single task gated behind a &quot;Confirm
            Your Enrollment&quot; prerequisite — their reasoning was
            understandable, but the user experience implication was that a
            student who hadn&apos;t yet confirmed would see an entirely locked
            list, creating exactly the overwhelm we were trying to reduce.
          </p>
          <p>
            I advocated for a more nuanced approach: only tasks where enrollment
            confirmation was a genuine operational dependency would carry the
            gate. The rest would be visible and actionable immediately, giving
            students momentum and a sense of progress from day one. After
            several conversations and a demonstration of the proposed
            experience, Admissions came around. It&apos;s one of the decisions
            I&apos;m most proud of — it required holding the line on user
            experience while still respecting a legitimate stakeholder concern.
          </p>

          <h3 className="font-display font-bold text-lg text-(--text-primary) mt-8 mb-3">
            Championing across campus
          </h3>
          <p>
            Getting departments to participate wasn&apos;t automatic. It
            required running info sessions, meeting with department
            representatives, and consistently making the case for why a
            centralized list served their goals better than another siloed
            communication channel. The framing that resonated most: &quot;Your
            message is competing with everyone else&apos;s. This gives it a
            better chance of being seen and acted on.&quot;
          </p>
          <p>
            The harder — and more important — work was keeping partners focused
            on the student&apos;s experience rather than their office&apos;s
            needs. Every department came in with their own priorities, their own
            language, and their own definition of what &quot;important&quot;
            meant. Some were easy to reorient toward the student perspective;
            others required more sustained advocacy. The consistent anchor
            throughout was the research: when a debate arose about whether a
            task belonged on the list or how it should be framed, we came back
            to what students actually told us. That&apos;s what kept the product
            from becoming a bulletin board for institutional announcements.
          </p>
        </div>
      </section>

      {/* ── OUTCOME ── */}
      <section className="mb-16">
        <h2 className="font-display font-bold text-2xl text-(--text-primary) mb-6 pb-4 border-b border-(--border)">
          Outcome & Impact
        </h2>
        <div className="space-y-4 font-body text-(--text-secondary) leading-relaxed">
          <p>
            The New Student To-Do List launched in spring 2020 — the same week
            UW–Madison closed its campus for the COVID-19 pandemic. The timing
            was not ideal, but it also underscored how much the tool was needed:
            students navigating a profoundly uncertain transition to college now
            had at least one clear, centralized place to track what they needed
            to do.
          </p>
          <p>
            We launched with ~1,000 users and approximately a dozen tasks. Over
            the following years, through consistent iteration, department
            outreach, and personalization improvements, the platform grew to
            serve the full incoming class.
          </p>

          <div className="grid md:grid-cols-2 gap-4 my-8">
            {[
              {
                stat: '13,000+',
                label: 'Annual users',
                note: "Exceeds incoming class size due to students who apply but don't ultimately enroll",
              },
              {
                stat: '98%',
                label: 'Adoption rate',
                note: 'Among students who actually enroll at UW–Madison',
              },
              {
                stat: '10+',
                label: 'Participating departments',
                note: 'From Financial Aid and Housing to Health Services and the Registrar',
              },
              {
                stat: '4',
                label: 'National conference presentations',
                note: 'NODA regional and national, including the 2024 Regional Showcase Award',
              },
            ].map((item) => (
              <div
                key={item.label}
                className="p-6 rounded-xl border border-(--border) bg-(--surface)"
              >
                <p className="font-display font-bold text-3xl text-(--cyan-accessible) mb-1">
                  {item.stat}
                </p>
                <p className="font-body font-semibold text-sm text-(--text-primary) mb-1">
                  {item.label}
                </p>
                <p className="font-body text-xs text-(--text-muted) leading-relaxed">
                  {item.note}
                </p>
              </div>
            ))}
          </div>

          <p>
            The product also became a case study in the orientation and
            transition field — I presented on its development process at two
            NODA regional conferences and two national conferences. At the 2024
            regional conference, the presentation received the Regional Showcase
            Award, earning automatic selection to the national stage.
          </p>
        </div>
      </section>

      {/* ── LEARNINGS ── */}
      <section className="mb-16">
        <h2 className="font-display font-bold text-2xl text-(--text-primary) mb-6 pb-4 border-b border-(--border)">
          What I Learned
        </h2>
        <div className="space-y-4 font-body text-(--text-secondary) leading-relaxed">
          <p>
            This project taught me more about product management than anything
            else I&apos;ve worked on — not because it was technically complex,
            but because the organizational complexity was immense.
          </p>
          <p>
            The biggest lesson:{' '}
            <span className="text-(--text-primary) font-medium">
              shared understanding of the problem is more valuable than any
              feature.
            </span>{' '}
            The journey mapping session, where ten departments saw the student
            experience together for the first time, did more to unlock alignment
            than any presentation or proposal I could have written. When people
            see the same thing, they start pulling in the same direction.
          </p>
          <p>
            I also learned to be a better advocate for users in stakeholder
            conversations. It&apos;s easy to default to whatever the loudest
            stakeholder wants. The enrollment gate situation required me to come
            prepared — with data, with a prototype, with a clear articulation of
            the tradeoff — and make the case calmly and repeatedly until the
            room came around. That&apos;s a muscle I&apos;ve kept exercising
            ever since.
          </p>
          <p>
            Finally: launch small, learn fast, iterate. We didn&apos;t launch
            with every feature or every department. We launched with enough to
            be useful, watched how students used it, and let that guide what
            came next. The 98% adoption rate didn&apos;t happen at launch — it
            happened over years of listening and improving.
          </p>
          <p>
            One thing I don&apos;t take for granted: I got to talk directly to
            the people I was building for. User interviews, card sorting
            activities, casual hallway conversations — that direct connection to
            students is something most technologists never get, and it shaped
            every meaningful decision we made. It&apos;s also what made the work
            feel real. When you&apos;ve sat across from a nervous incoming
            freshman and heard them describe feeling overwhelmed,
            &quot;personalized, seamless, and supportive&quot; stops being a
            design principle and starts being a responsibility.
          </p>
        </div>
      </section>
    </article>
  );
}
