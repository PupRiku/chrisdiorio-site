import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 pt-36 pb-24">
      <p className="font-body text-(--cyan-accessible) text-sm font-medium tracking-widest uppercase mb-4">
        About
      </p>
      <h1 className="font-display font-bold text-4xl md:text-5xl text-(--text-primary) mb-12">
        Hi, I&apos;m Chris.
      </h1>

      <div className="font-body text-lg text-(--text-secondary) leading-relaxed">
        {/* Floated image */}
        <div className="relative float-right ml-10 mb-6 w-72">
          <div className="relative rounded-2xl overflow-hidden aspect-4/5">
            <Image
              src="/headshot.jpg"
              alt="Chris Diorio"
              fill
              sizes="288px"
              className="object-cover object-[center_15%]"
              priority
            />
          </div>
          <div className="absolute -bottom-3 -right-3 w-full h-full rounded-2xl border-2 border-brand-orange -z-10" />
        </div>

        {/* All copy flows naturally around the image */}
        <div className="space-y-6">
          <p>
            I&apos;m a product manager and technologist with a background in
            Human-Computer Interaction and UX Design. I&apos;ve spent the last
            7+ years at the University of Wisconsin–Madison building digital
            tools for one of the most important transitions in a young
            person&apos;s life — starting college.
          </p>
          <p>
            I own the product roadmap for a portfolio of applications that serve
            13,000+ students annually. I do the user research, run the
            stakeholder meetings, prioritize the backlog, and work shoulder to
            shoulder with developers to ship things that actually work.
          </p>
          <p>
            My background in UX means I&apos;m never satisfied with{' '}
            <em>&quot;technically it works.&quot;</em>&nbsp;My background in QA
            means I&apos;m never satisfied until I&apos;ve tried to break it.
            And my background in theatre means I understand that the experience
            people have matters just as much as the function they&apos;re
            completing.
          </p>
          <p>
            I&apos;m genuinely excited about AI — not as a buzzword, but as a
            tool that, used thoughtfully, lets people do more of what
            they&apos;re actually good at. I advocate for it at work, build with
            it in my side projects, and think carefully about where the human
            needs to stay in the loop.
          </p>
          <p>
            Outside of work: I direct and stage manage at Bartell Theater in
            Madison, DM multiple D&amp;D campaigns, and am deeply embedded in
            several communities I care about — including the LGBTQ leather
            community, the furry fandom, and NODA, where I&apos;ve served in
            regional leadership and presented at national conferences.
          </p>
          <p className="font-semibold text-(--text-primary)">
            My motto: build <span className="text-brand-orange">with</span> your
            users, not just <span className="text-brand-orange">for</span> them.
          </p>
        </div>
      </div>
    </div>
  );
}
