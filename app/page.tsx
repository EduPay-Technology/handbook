'use client'

import { useEffect, useState } from 'react'

export default function FoundingTeamCharter() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      {/* Header with spacing */}
      <header className="border-b border-border">
        <div className="mx-auto max-w-3xl px-6 py-16 md:py-24">
          {/* Logo/Brand - subtle */}
          <div className="mb-12 text-xs font-semibold tracking-widest text-muted-foreground uppercase">
            EduPay
          </div>

          {/* Main title */}
          <h1 className="text-5xl md:text-6xl font-light tracking-tight mb-4">
            <span className="text-balance">Founding Team Charter</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed">
            How we build EduPay together.
          </p>
        </div>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </header>

      {/* Main content */}
      <main className="mx-auto max-w-3xl px-6 py-16 md:py-24">
        {/* Mission Section */}
        <Section title="Mission">
          <p className="text-lg leading-relaxed text-foreground">
            EduPay exists to modernize school operations through technology, helping schools focus on education instead of administration.
          </p>
        </Section>

        {/* Vision Section */}
        <Section title="Vision">
          <div className="space-y-4">
            <p className="text-lg leading-relaxed text-foreground">
              We are not building another CRUD application.
            </p>
            <p className="text-lg leading-relaxed text-foreground">
              We are building the digital infrastructure connecting schools, parents, students, and educational services.
            </p>
          </div>
        </Section>

        {/* Current Stage Section */}
        <Section title="Current Stage">
          <ul className="space-y-3">
            {[
              'Early-stage startup',
              'Founder-led',
              'Pre-revenue',
              'Built by collaborators',
              'Fast iteration',
              'Long-term vision',
            ].map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-foreground"
              >
                <span className="text-primary mt-1.5 font-semibold">•</span>
                <span className="text-base leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </Section>

        {/* Who We're Looking For Section */}
        <Section title="Who We&apos;re Looking For">
          <p className="text-base text-muted-foreground mb-4">People who:</p>
          <ul className="space-y-3">
            {[
              'Love building products.',
              'Communicate well.',
              'Take ownership.',
              'Learn continuously.',
              'Respect others.',
              'Enjoy solving real problems.',
            ].map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-foreground"
              >
                <span className="text-primary mt-1.5 font-semibold">•</span>
                <span className="text-base leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </Section>

        {/* Values Section */}
        <Section title="Our Values">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              'Ownership',
              'Transparency',
              'Respect',
              'Curiosity',
              'Craftsmanship',
              'Continuous Improvement',
              'Bias for Action',
              'Team over Ego',
              'Quality over Quantity',
            ].map((value, idx) => (
              <div
                key={idx}
                className="px-4 py-3 border border-border rounded-sm bg-card hover:bg-secondary transition-colors duration-200"
              >
                <p className="text-sm font-medium text-foreground">{value}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Engineering Principles */}
        <Section title="Engineering Principles">
          <ul className="space-y-3">
            {[
              'Write readable code.',
              'Review every Pull Request.',
              'Document important decisions.',
              'Keep commits meaningful.',
              'Test your work.',
              'Think before building.',
              'Always leave the codebase better than you found it.',
            ].map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-foreground"
              >
                <span className="text-primary mt-1.5 font-semibold">•</span>
                <span className="text-base leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </Section>

        {/* Communication */}
        <Section title="Communication">
          <ul className="space-y-3">
            {[
              'Discord for daily communication.',
              'GitHub Issues for tasks.',
              'Pull Requests for code review.',
              'Weekly sync meeting.',
              'Ask questions early.',
              'No blame culture.',
            ].map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-foreground"
              >
                <span className="text-primary mt-1.5 font-semibold">•</span>
                <span className="text-base leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </Section>

        {/* Expectations */}
        <Section title="Expectations">
          <div className="space-y-4">
            <p className="text-base leading-relaxed text-foreground">
              This is not a traditional job.
            </p>
            <p className="text-base leading-relaxed text-foreground">
              There are no fixed working hours.
            </p>
            <p className="text-base leading-relaxed text-foreground">
              Everyone contributes based on their availability.
            </p>
            <div className="pt-4 border-t border-border">
              <ul className="space-y-3">
                {[
                  'Consistency matters more than intensity.',
                  'Communicate if you&apos;re unavailable.',
                  'Respect deadlines you commit to.',
                ].map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-foreground"
                  >
                    <span className="text-primary mt-1.5 font-semibold">•</span>
                    <span className="text-base leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {/* Decision Making */}
        <Section title="Decision Making">
          <ul className="space-y-3">
            {[
              'Everyone has a voice.',
              'Everyone is encouraged to propose ideas.',
              'The founder makes final product decisions after gathering feedback.',
            ].map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-foreground"
              >
                <span className="text-primary mt-1.5 font-semibold">•</span>
                <span className="text-base leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </Section>

        {/* Recognition */}
        <Section title="Recognition">
          <div className="space-y-4">
            <p className="text-base leading-relaxed text-foreground">
              Every contributor matters.
            </p>
            <p className="text-base leading-relaxed text-foreground">
              Contributors will be credited publicly.
            </p>
            <p className="text-base leading-relaxed text-foreground">
              As EduPay grows, opportunities for partnership, revenue sharing, or equity-based collaboration may be discussed transparently based on long-term contribution and impact.
            </p>
          </div>
        </Section>

        {/* Our Road Ahead */}
        <Section title="Our Road Ahead">
          <div className="space-y-4">
            {[
              'School Platform',
              'Parent Portal',
              'Mobile Applications',
              'Online Payments',
              'AI Assistant',
              'Educational Ecosystem',
            ].map((milestone, idx, arr) => (
              <div key={idx}>
                <div className="text-base font-medium text-foreground">
                  {milestone}
                </div>
                {idx < arr.length - 1 && (
                  <div className="my-4 flex justify-center">
                    <div className="text-2xl text-muted-foreground">↓</div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Section>

        {/* Closing CTA Section */}
        <div className="mt-20 pt-16 border-t border-border">
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-6">
                <span className="text-balance">
                  Let&apos;s Build Something Meaningful.
                </span>
              </h2>
              <blockquote className="border-l-2 border-primary pl-6 py-4">
                <p className="text-lg font-light leading-relaxed italic text-foreground">
                  We&apos;re not here to build software.
                </p>
                <p className="text-lg font-light leading-relaxed italic text-foreground mt-2">
                  We&apos;re here to build something schools can depend on.
                </p>
              </blockquote>
            </div>

            {/* Signature */}
            <div className="pt-8">
              <p className="text-sm text-muted-foreground">
                — Mohammed
              </p>
              <p className="text-sm text-muted-foreground">
                Founder & Product Lead
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer spacing */}
      <div className="h-16" />
    </div>
  )
}

interface SectionProps {
  title: string
  children: React.ReactNode
}

function Section({ title, children }: SectionProps) {
  return (
    <section className="mb-16 md:mb-20 scroll-mt-20">
      <h2 className="text-2xl md:text-3xl font-light tracking-tight mb-6 text-foreground">
        {title}
      </h2>
      <div className="text-base leading-relaxed">
        {children}
      </div>
    </section>
  )
}
