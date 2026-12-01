import type { ComponentType } from "react";
import type { MagicData, SectionKey } from "./schema";
import { AchievementCard } from "./components/achievement-card";
import BlurFade from "./components/blur-fade";
import BlurFadeText from "./components/blur-fade-text";
import { GitHubContributions } from "./components/github-contributions";
import { Markdown } from "./components/markdown";
import { ProjectCard } from "./components/project-card";
import { ResumeCard } from "./components/resume-card";
import { BLUR_FADE_DELAY, firstNameOf, initialsOf, period } from "./lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";

type SectionProps = { data: MagicData };

/* ---------- shared bits ---------- */

function SectionIntro({ label, title, subtitle, delay }: { label: string; title: string; subtitle?: string; delay: number }) {
  return (
    <BlurFade delay={delay}>
      <div className="flex flex-col items-center justify-center space-y-4 text-center">
        <div className="space-y-2">
          <div className="inline-block rounded-lg bg-foreground text-background px-3 py-1 text-sm">{label}</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">{title}</h2>
          {subtitle && (
            <Markdown className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              {subtitle}
            </Markdown>
          )}
        </div>
      </div>
    </BlurFade>
  );
}

function SimpleHeading({ children, delay }: { children: string; delay: number }) {
  return (
    <BlurFade delay={delay}>
      <h2 className="text-xl font-bold">{children}</h2>
    </BlurFade>
  );
}

/* ---------- sections ---------- */

export function Hero({ data }: SectionProps) {
  const { name, headline, avatarUrl } = data.basics;
  return (
    <section id="hero">
      <div className="mx-auto w-full max-w-2xl space-y-8">
        <div className="gap-2 flex justify-between">
          <div className="flex-col flex flex-1 space-y-1.5">
            <BlurFadeText
              delay={BLUR_FADE_DELAY}
              className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none"
              yOffset={8}
              text={`Hi, I'm ${firstNameOf(name)} 👋`}
            />
            {headline && <BlurFadeText className="max-w-[600px] md:text-xl" delay={BLUR_FADE_DELAY} text={headline} />}
          </div>
          <BlurFade delay={BLUR_FADE_DELAY}>
            <Avatar className="size-28 border">
              {avatarUrl && <AvatarImage alt={name} src={avatarUrl} className="object-cover" />}
              <AvatarFallback>{initialsOf(name)}</AvatarFallback>
            </Avatar>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}

function About({ data }: SectionProps) {
  return (
    <section id="about">
      <SimpleHeading delay={BLUR_FADE_DELAY * 3}>About</SimpleHeading>
      <BlurFade delay={BLUR_FADE_DELAY * 4}>
        <Markdown className="prose max-w-full text-pretty font-sans text-sm text-muted-foreground dark:prose-invert">
          {data.basics.summary}
        </Markdown>
      </BlurFade>
    </section>
  );
}

function Skills({ data }: SectionProps) {
  return (
    <section id="skills">
      <div className="flex min-h-0 flex-col gap-y-3">
        <SimpleHeading delay={BLUR_FADE_DELAY * 9}>Skills</SimpleHeading>
        <div className="flex flex-wrap gap-1">
          {data.skills.map((skill, id) => (
            <BlurFade key={skill} delay={BLUR_FADE_DELAY * 10 + id * 0.05}>
              <Badge>{skill}</Badge>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}

function GitHub({ data }: SectionProps) {
  return (
    <section id="github">
      <div className="flex min-h-0 flex-col gap-y-3">
        <GitHubContributions username={data.extras.githubUsername!} />
      </div>
    </section>
  );
}

function Work({ data }: SectionProps) {
  return (
    <section id="work">
      <div className="flex min-h-0 flex-col gap-y-3">
        <SimpleHeading delay={BLUR_FADE_DELAY * 5}>Work Experience</SimpleHeading>
        {data.work.map((w, id) => (
          <BlurFade key={`${w.org}-${id}`} delay={BLUR_FADE_DELAY * 6 + id * 0.05}>
            <ResumeCard
              logoUrl={w.logoUrl}
              altText={w.org}
              title={w.org}
              subtitle={w.role}
              period={period(w.start, w.end)}
              description={w.description}
            />
          </BlurFade>
        ))}
      </div>
    </section>
  );
}

function Projects({ data }: SectionProps) {
  const c = data.copy.projects;
  return (
    <section id="projects">
      <div className="space-y-12 w-full py-12">
        <SectionIntro
          delay={BLUR_FADE_DELAY * 11}
          label={c?.label ?? "My Projects"}
          title={c?.title ?? "Check out my latest work"}
          subtitle={c?.subtitle}
        />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 max-w-[800px] mx-auto">
          {data.projects.map((project, id) => (
            <BlurFade key={`${project.title}-${id}`} delay={BLUR_FADE_DELAY * 12 + id * 0.05}>
              <ProjectCard project={project} />
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}

function Achievements({ data }: SectionProps) {
  const c = data.copy.achievements;
  const subtitle = c?.subtitle?.replaceAll("{count}", String(data.achievements.length));
  return (
    <section id="achievements">
      <div className="space-y-12 w-full py-12">
        <SectionIntro
          delay={BLUR_FADE_DELAY * 13}
          label={c?.label ?? "Achievements"}
          title={c?.title ?? "Highlights"}
          subtitle={subtitle}
        />
        <BlurFade delay={BLUR_FADE_DELAY * 14}>
          <ul className="mb-4 ml-4 divide-y divide-dashed border-l">
            {data.achievements.map((item, id) => (
              <BlurFade key={`${item.title}-${item.date}-${id}`} delay={BLUR_FADE_DELAY * 15 + id * 0.05}>
                <AchievementCard item={item} />
              </BlurFade>
            ))}
          </ul>
        </BlurFade>
      </div>
    </section>
  );
}

function Certifications({ data }: SectionProps) {
  return (
    <section id="certifications">
      <div className="flex min-h-0 flex-col gap-y-3">
        <SimpleHeading delay={BLUR_FADE_DELAY * 7}>Certifications</SimpleHeading>
        {data.certifications.map((cert, id) => (
          <BlurFade key={`${cert.name}-${id}`} delay={BLUR_FADE_DELAY * 8 + id * 0.05}>
            <ResumeCard
              href={cert.url}
              logoUrl={cert.logoUrl}
              altText={cert.issuer ?? cert.name}
              title={cert.name}
              subtitle={cert.issuer}
              period={cert.date}
            />
          </BlurFade>
        ))}
      </div>
    </section>
  );
}

function Education({ data }: SectionProps) {
  return (
    <section id="education">
      <div className="flex min-h-0 flex-col gap-y-3">
        <SimpleHeading delay={BLUR_FADE_DELAY * 7}>Education</SimpleHeading>
        {data.education.map((e, id) => (
          <BlurFade key={`${e.school}-${id}`} delay={BLUR_FADE_DELAY * 8 + id * 0.05}>
            <ResumeCard
              logoUrl={e.logoUrl}
              altText={e.school}
              title={e.school}
              subtitle={e.degree}
              period={period(e.start, e.end, false)}
            />
          </BlurFade>
        ))}
      </div>
    </section>
  );
}

function defaultContactMessage(data: MagicData) {
  const { links, email } = data.basics;
  const linkedin = links.find((l) => l.kind === "linkedin");
  if (linkedin) return `Want to chat? Send me a message [on LinkedIn](${linkedin.url}) and I'll get back to you.`;
  if (email) return `Want to chat? [Drop me an email](mailto:${email}) and I'll get back to you.`;
  const first = links[0];
  return first ? `Want to chat? [Reach out here](${first.url}).` : "";
}

function Contact({ data }: SectionProps) {
  const c = data.copy.contact;
  const message = c?.subtitle ?? defaultContactMessage(data);
  return (
    <section id="contact">
      <div className="grid items-center justify-center gap-4 px-4 text-center md:px-6 w-full py-12">
        <BlurFade delay={BLUR_FADE_DELAY * 16}>
          <div className="space-y-3">
            <div className="inline-block rounded-lg bg-foreground text-background px-3 py-1 text-sm">
              {c?.label ?? "Contact"}
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">{c?.title ?? "Get in Touch"}</h2>
            {message && (
              <Markdown
                className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed"
                linkClassName="text-blue-500 hover:underline"
              >
                {message}
              </Markdown>
            )}
          </div>
        </BlurFade>
      </div>
    </section>
  );
}

/* ---------- registry: order comes from data.sectionOrder ---------- */

export const SECTIONS: Record<SectionKey, { Component: ComponentType<SectionProps>; isVisible: (d: MagicData) => boolean }> = {
  about: { Component: About, isVisible: (d) => d.basics.summary.trim().length > 0 },
  skills: { Component: Skills, isVisible: (d) => d.skills.length > 0 },
  github: { Component: GitHub, isVisible: (d) => !!d.extras.githubUsername },
  work: { Component: Work, isVisible: (d) => d.work.length > 0 },
  projects: { Component: Projects, isVisible: (d) => d.projects.length > 0 },
  achievements: { Component: Achievements, isVisible: (d) => d.achievements.length > 0 },
  certifications: { Component: Certifications, isVisible: (d) => d.certifications.length > 0 },
  education: { Component: Education, isVisible: (d) => d.education.length > 0 },
  contact: { Component: Contact, isVisible: (d) => d.basics.links.length > 0 || !!d.basics.email },
};
