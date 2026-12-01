import { PortfolioData } from "@/lib/schema";

/**
 * Dev — a centred single-column resume portfolio.
 *
 * Layout adapted from dillionverma/portfolio (MIT License, Copyright (c) 2024
 * Dillion Verma). The MIT licence requires its copyright notice to travel with
 * the work, which is why this comment stays in the file.
 *
 * Adapted for the Cocain template contract:
 *  - renders through renderToStaticMarkup, so the original's useState +
 *    framer-motion expanders became <details>/<summary>, and its BlurFade
 *    entrance animations are dropped
 *  - the GitHub contribution calendar is left out: it needs a live API call
 *    from a client component
 *  - theming is CSS-variable based rather than a `.dark` class on <html>: a
 *    template renders both inside the editor and on the published page, and
 *    must not inherit either host's theme
 */

interface TemplateProps {
  data: PortfolioData;
}

/**
 * The original's shadcn tokens, copied value for value from its globals.css.
 * Scoped to `.dv` so nothing here leaks into the editor chrome around it.
 */
const THEME_CSS = `
.dv{--bg:0 0% 100%;--fg:0 0% 3.9%;--card:0 0% 100%;--primary:0 0% 9%;--primary-fg:0 0% 98%;--secondary:0 0% 96.1%;--secondary-fg:0 0% 9%;--muted-fg:0 0% 45.1%;--border:0 0% 89.8%;--dot:rgba(0,0,0,.2)}
.dv[data-theme="dark"]{--bg:0 0% 3.9%;--fg:0 0% 98%;--card:0 0% 3.9%;--primary:0 0% 98%;--primary-fg:0 0% 9%;--secondary:0 0% 14.9%;--secondary-fg:0 0% 98%;--muted-fg:0 0% 63.9%;--border:0 0% 14.9%;--dot:rgba(255,255,255,.2)}
@media (prefers-color-scheme: dark){.dv[data-theme="system"]{--bg:0 0% 3.9%;--fg:0 0% 98%;--card:0 0% 3.9%;--primary:0 0% 98%;--primary-fg:0 0% 9%;--secondary:0 0% 14.9%;--secondary-fg:0 0% 98%;--muted-fg:0 0% 63.9%;--border:0 0% 14.9%;--dot:rgba(255,255,255,.2)}}
.dv-dots{background-image:radial-gradient(var(--dot) 0.82px, transparent 0.82px);background-size:16px 16px;background-position:5px 5px}
.dv{--avatar-bg:transparent}
.dv[data-theme="dark"]{--avatar-bg:hsl(0 0% 98%)}
@media (prefers-color-scheme: dark){.dv[data-theme="system"]{--avatar-bg:hsl(0 0% 98%)}}
.dv summary{list-style:none}
.dv summary::-webkit-details-marker{display:none}
`;

const FG = "text-[hsl(var(--fg))]";
const MUTED = "text-[hsl(var(--muted-fg))]";
const BORDER = "border-[hsl(var(--border))]";
const CARD = `rounded-xl border ${BORDER} bg-[hsl(var(--card))] shadow`;
const PILL =
  "inline-flex items-center rounded-md border border-transparent bg-[hsl(var(--primary))] px-2.5 py-0.5 text-xs font-semibold text-[hsl(var(--primary-fg))] shadow";

const firstLetter = (s: string) => (s.trim()[0] ?? "?").toUpperCase();

/**
 * Renders [text](url) inline links in otherwise plain text. Bios written in the
 * original project lean on these; printing the raw brackets looks broken.
 * Only http(s), mailto and same-page #anchors become links — anything else
 * (javascript:, data:) stays as plain text.
 */
function renderInlineLinks(text: string, accent: string) {
  const parts: React.ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const [, label, href] = m;
    const safe = /^(https?:\/\/|mailto:|#)/i.test(href);
    parts.push(
      safe ? (
        <a
          key={i++}
          href={href}
          target={href.startsWith("#") ? undefined : "_blank"}
          rel={href.startsWith("#") ? undefined : "noreferrer"}
          className="underline underline-offset-2"
          style={{ color: accent }}
        >
          {label}
        </a>
      ) : (
        label
      )
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

/** The original's Avatar: size-12 bordered circle, logo contained, letter fallback. */
function LogoAvatar({ src, alt }: { src?: string; alt: string }) {
  return (
    <span
      className={`flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full border ${BORDER} bg-[var(--avatar-bg)]`}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} className="h-full w-full object-contain" />
      ) : (
        <span className={`text-sm font-semibold ${MUTED}`}>{firstLetter(alt)}</span>
      )}
    </span>
  );
}

/** Pill + oversized heading + lead, used by Projects / Highlights / Contact. */
function SectionIntro({ pill, title, lead }: { pill: string; title: string; lead?: string }) {
  return (
    <div className="flex flex-col items-center justify-center space-y-4 text-center">
      <div className="space-y-2">
        <div className="inline-block rounded-lg bg-[hsl(var(--primary))] px-3 py-1 text-sm text-[hsl(var(--primary-fg))]">
          {pill}
        </div>
        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">{title}</h2>
        {lead && (
          <p className={`${MUTED} md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed`}>
            {lead}
          </p>
        )}
      </div>
    </div>
  );
}

/** The original's ResumeCard. <details> gives its click-to-expand without JS. */
function ResumeRow({
  logoUrl,
  title,
  subtitle,
  period,
  description,
}: {
  logoUrl?: string;
  title: string;
  subtitle?: string;
  period: string;
  description?: string;
}) {
  const header = (expandable: boolean) => (
    <div className="ml-4 flex flex-grow flex-col">
      <div className="flex flex-col space-y-1.5 p-6 pl-0">
        <div className="flex items-center justify-between gap-x-2 text-base">
          <h3 className="inline-flex items-center text-xs font-semibold leading-none sm:text-sm">
            {title}
            {expandable && (
              <span className="ml-1 inline-block translate-x-0 opacity-0 transition-all duration-300 ease-out group-hover:translate-x-1 group-hover:opacity-100 group-open:rotate-90">
                ›
              </span>
            )}
          </h3>
          <div className={`text-right text-xs tabular-nums sm:text-sm ${MUTED}`}>{period}</div>
        </div>
        {subtitle && <div className="text-xs">{subtitle}</div>}
      </div>
    </div>
  );

  if (!description) {
    return (
      <div className={`${CARD} flex items-center justify-center pl-5`}>
        <div className="flex-none">
          <LogoAvatar src={logoUrl} alt={title} />
        </div>
        {header(false)}
      </div>
    );
  }

  return (
    <details className={`${CARD} group`}>
      <summary className="flex cursor-pointer items-center justify-center pl-5">
        <div className="flex-none">
          <LogoAvatar src={logoUrl} alt={title} />
        </div>
        {header(true)}
      </summary>
      <div className="px-5 pb-4 pl-[5.25rem] text-xs sm:text-sm">{description}</div>
    </details>
  );
}

const SOCIAL_ICONS: Record<string, React.ReactNode> = {
  github: (
    <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49l-.01-1.9c-2.78.62-3.37-1.21-3.37-1.21-.46-1.18-1.11-1.5-1.11-1.5-.91-.63.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.86.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9l-.01 2.82c0 .27.18.59.69.49A10.27 10.27 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z" />
  ),
  linkedin: (
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.65h.05c.53-.95 1.83-1.95 3.76-1.95 4.02 0 4.76 2.5 4.76 5.76V21h-4v-5.76c0-1.37-.03-3.14-1.98-3.14-1.98 0-2.28 1.5-2.28 3.04V21h-4V9Z" />
  ),
  twitter: (
    <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.21-6.82-5.96 6.82H1.68l7.73-8.84L1.25 2.25h6.82l4.71 6.23 5.46-6.23Zm-1.16 17.52h1.83L7.01 4.13H5.05l12.03 15.64Z" />
  ),
  instagram: (
    <path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85C2.38 3.92 3.89 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16Zm0 5.68a4.16 4.16 0 1 0 0 8.32 4.16 4.16 0 0 0 0-8.32Zm0 6.86a2.7 2.7 0 1 1 0-5.4 2.7 2.7 0 0 1 0 5.4Zm4.33-7.99a.97.97 0 1 0 0-1.95.97.97 0 0 0 0 1.95Z" />
  ),
  website: (
    <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.93 6h-2.95a15.6 15.6 0 0 0-1.38-3.56A8.03 8.03 0 0 1 18.93 8ZM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96ZM4.26 14a8.1 8.1 0 0 1 0-4h3.38a16.6 16.6 0 0 0 0 4H4.26Zm.81 2h2.95c.33 1.27.8 2.47 1.38 3.56A8.03 8.03 0 0 1 5.07 16Zm2.95-8H5.07a8.03 8.03 0 0 1 4.33-3.56A15.6 15.6 0 0 0 8.02 8ZM12 19.96A13.1 13.1 0 0 1 10.09 16h3.82A13.1 13.1 0 0 1 12 19.96ZM14.34 14H9.66a14.8 14.8 0 0 1 0-4h4.68a14.8 14.8 0 0 1 0 4Zm.26 5.56c.58-1.09 1.05-2.29 1.38-3.56h2.95a8.03 8.03 0 0 1-4.33 3.56ZM16.36 14a16.6 16.6 0 0 0 0-4h3.38a8.1 8.1 0 0 1 0 4h-3.38Z" />
  ),
  email: (
    <path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm9 7.3L4.5 7h15L12 12.3ZM4 17h16V9.1l-7.4 5.2a1 1 0 0 1-1.2 0L4 9.1V17Z" />
  ),
};

function SocialGlyph({ platform }: { platform: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden="true">
      {SOCIAL_ICONS[platform] ?? SOCIAL_ICONS.website}
    </svg>
  );
}

/** The original's floating dock. Static: its magnification needs JS. */
function Dock({ socials, email }: { socials: PortfolioData["profile"]["socials"]; email?: string }) {
  const items = socials.filter((s) => s.url);
  if (items.length === 0 && !email) return null;
  const btn = `flex size-12 items-center justify-center rounded-full ${FG} transition-colors hover:bg-[hsl(var(--secondary))]`;
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 mx-auto mb-4 flex h-full max-h-14 origin-bottom justify-center">
      <nav
        aria-label="Links"
        className={`pointer-events-auto flex h-full items-center gap-1 rounded-full border ${BORDER} bg-[hsl(var(--bg))] px-1 [box-shadow:0_0_0_1px_rgba(0,0,0,.03),0_2px_4px_rgba(0,0,0,.05),0_12px_24px_rgba(0,0,0,.05)]`}
      >
        {items.map((s) => (
          <a
            key={s.platform + s.url}
            href={s.url}
            target="_blank"
            rel="noreferrer"
            title={s.platform}
            className={btn}
          >
            <SocialGlyph platform={s.platform} />
          </a>
        ))}
        {email && (
          <>
            <span className="mx-0.5 h-8 w-px bg-[hsl(var(--border))]" />
            <a href={`mailto:${email}`} title="Email" className={btn}>
              <SocialGlyph platform="email" />
            </a>
          </>
        )}
      </nav>
    </div>
  );
}

function Media({ video, image, title }: { video?: string; image?: string; title: string }) {
  if (video) {
    return (
      <video
        src={video}
        autoPlay
        loop
        muted
        playsInline
        className="pointer-events-none mx-auto h-40 w-full object-cover object-top"
      />
    );
  }
  if (image) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={image} alt={title} className="h-40 w-full overflow-hidden object-cover object-top" />
    );
  }
  return null;
}

export function DevTemplate({ data }: TemplateProps) {
  const { profile, experience, education, projects, skills, extras, settings } = data;
  const accent = settings.accentColor || "#2563EB";
  const theme = settings.theme ?? "system";
  const hidden = new Set(settings.hiddenSections || []);
  const firstName = profile.fullName.split(" ")[0] || profile.fullName;

  const linkedin = profile.socials.find((s) => s.platform === "linkedin" && s.url);
  const anySocial = profile.socials.find((s) => s.url);
  const contactHref =
    linkedin?.url || anySocial?.url || (profile.email ? `mailto:${profile.email}` : "");

  const show = (key: string, list: unknown[]) => !hidden.has(key) && list.length > 0;
  const order = settings.sectionOrder?.length
    ? settings.sectionOrder
    : ["experience", "projects", "education", "skills", "extras"];

  const sections: Record<string, React.ReactNode> = {
    experience: show("experience", experience) ? (
      <section key="experience" className="flex min-h-0 flex-col gap-y-3">
        <h2 className="text-xl font-bold">Work Experience</h2>
        {experience.map((job) => (
          <ResumeRow
            key={job.id}
            logoUrl={job.logoUrl}
            title={job.company}
            subtitle={job.role}
            period={`${job.start} - ${job.end || "Present"}`}
            description={
              [job.description, ...(job.highlights || [])].filter(Boolean).join(" ") || undefined
            }
          />
        ))}
      </section>
    ) : null,

    education: show("education", education) ? (
      <section key="education" className="flex min-h-0 flex-col gap-y-3">
        <h2 className="text-xl font-bold">Education</h2>
        {education.map((ed) => (
          <ResumeRow
            key={ed.id}
            logoUrl={ed.logoUrl}
            title={ed.school}
            subtitle={[ed.degree, ed.field].filter(Boolean).join(", ")}
            period={`${ed.start} - ${ed.end || "Present"}`}
            description={ed.notes || undefined}
          />
        ))}
      </section>
    ) : null,

    skills: show("skills", skills) ? (
      <section key="skills" className="flex min-h-0 flex-col gap-y-3">
        <h2 className="text-xl font-bold">Skills</h2>
        <div className="flex flex-wrap gap-1">
          {skills.map((skill) => (
            <span key={skill.id} className={PILL}>
              {skill.name}
            </span>
          ))}
        </div>
      </section>
    ) : null,

    projects: show("projects", projects) ? (
      <section key="projects" className="w-full space-y-12 py-12">
        <SectionIntro
          pill="My Projects"
          title="Check out my latest work"
          lead="I've worked on a variety of projects, from simple websites to complex web applications. Here are a few of my favorites."
        />
        <div className="mx-auto grid max-w-[800px] grid-cols-1 gap-3 sm:grid-cols-2">
          {projects.map((p) => (
            <div
              key={p.id}
              className={`${CARD} flex h-full flex-col overflow-hidden transition-all duration-300 ease-out hover:shadow-lg`}
            >
              {(p.videoUrl || p.imageUrl) &&
                (p.link ? (
                  <a href={p.link} target="_blank" rel="noreferrer" className="block">
                    <Media video={p.videoUrl} image={p.imageUrl} title={p.title} />
                  </a>
                ) : (
                  <Media video={p.videoUrl} image={p.imageUrl} title={p.title} />
                ))}
              <div className="flex flex-col space-y-1.5 px-2 pt-2">
                <div className="space-y-1">
                  <h3 className="mt-1 text-base font-semibold leading-none tracking-tight">
                    {p.title}
                  </h3>
                  {p.dates && <time className="block text-xs">{p.dates}</time>}
                  <p className={`max-w-full text-pretty text-xs ${MUTED}`}>{p.summary}</p>
                </div>
              </div>
              <div className="mt-auto flex flex-col px-2">
                {p.tags.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1">
                    {p.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-md border border-transparent bg-[hsl(var(--secondary))] px-1 py-0 text-[10px] font-semibold text-[hsl(var(--secondary-fg))]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <div className="px-2 pb-2">
                {p.link && (
                  <a href={p.link} target="_blank" rel="noreferrer" className="mt-2 inline-block">
                    <span className="inline-flex items-center gap-2 rounded-md border border-transparent bg-[hsl(var(--primary))] px-2 py-1 text-[10px] font-semibold text-[hsl(var(--primary-fg))] shadow">
                      Website
                    </span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    ) : null,

    extras: show("extras", extras) ? (
      <section key="extras" className="w-full space-y-12 py-12">
        <SectionIntro
          pill="Highlights"
          title="I like building things"
          lead={`${extras.length} award${extras.length === 1 ? "" : "s"}, certification${
            extras.length === 1 ? "" : "s"
          } and things worth keeping.`}
        />
        <ul className={`mb-4 ml-4 divide-y divide-dashed border-l ${BORDER}`}>
          {extras.map((x) => (
            <li key={x.id} className="relative ml-10 py-4">
              <div className="absolute -left-16 top-2 flex items-center justify-center rounded-full bg-[hsl(var(--bg))]">
                <LogoAvatar src={x.imageUrl} alt={x.title} />
              </div>
              <div className="flex flex-1 flex-col justify-start gap-1">
                {x.date && <time className={`text-xs ${MUTED}`}>{x.date}</time>}
                <h3 className="font-semibold leading-none">{x.title}</h3>
                {(x.location || x.subtitle) && (
                  <p className={`text-sm ${MUTED}`}>{x.location || x.subtitle}</p>
                )}
                {x.description && <span className={`text-sm ${MUTED}`}>{x.description}</span>}
                {x.link && (
                  <div className="mt-2 flex flex-row flex-wrap items-start gap-2">
                    <a href={x.link} target="_blank" rel="noreferrer">
                      <span className={PILL}>Source</span>
                    </a>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>
    ) : null,
  };

  return (
    <div className={`dv ${FG}`} data-theme={theme}>
      <style dangerouslySetInnerHTML={{ __html: THEME_CSS }} />
      <div className="dv-dots min-h-screen bg-[hsl(var(--bg))] px-6 py-12 font-sans antialiased sm:py-24">
        <main className="mx-auto flex min-h-[100dvh] w-full max-w-5xl flex-col space-y-10 pb-24">
          {/* Hero — the only block the original narrows to max-w-2xl */}
          <section className="mx-auto w-full max-w-2xl space-y-8">
            <div className="flex justify-between gap-2">
              <div className="flex flex-1 flex-col space-y-1.5">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                  Hi, I&apos;m {firstName} 👋
                </h1>
                <p className="max-w-[600px] md:text-xl">{profile.headline}</p>
              </div>
              <span
                className={`flex size-28 shrink-0 items-center justify-center overflow-hidden rounded-full border ${BORDER} bg-[hsl(var(--secondary))]`}
              >
                {profile.avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={profile.avatarUrl}
                    alt={profile.fullName}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className={`text-2xl font-semibold ${MUTED}`}>
                    {firstLetter(profile.fullName)}
                  </span>
                )}
              </span>
            </div>
          </section>

          {profile.bio && (
            <section>
              <h2 className="text-xl font-bold">About</h2>
              <p className={`max-w-full text-pretty text-sm ${MUTED}`}>
                {renderInlineLinks(profile.bio, accent)}
              </p>
            </section>
          )}

          {order.map((key) => sections[key]).filter(Boolean)}

          <section className="w-full py-12">
            <div className="grid items-center justify-center gap-4 px-4 text-center md:px-6">
              <div className="space-y-3">
                <div className="inline-block rounded-lg bg-[hsl(var(--primary))] px-3 py-1 text-sm text-[hsl(var(--primary-fg))]">
                  Contact
                </div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Get in Touch</h2>
                <p
                  className={`mx-auto max-w-[600px] ${MUTED} md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed`}
                >
                  Want to chat? Just shoot me a dm{" "}
                  {contactHref ? (
                    <a
                      href={contactHref}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:underline"
                      style={{ color: accent }}
                    >
                      with a direct question
                    </a>
                  ) : (
                    "any time"
                  )}{" "}
                  and I&apos;ll respond whenever I can.
                </p>
              </div>
            </div>
          </section>
        </main>

        <Dock socials={profile.socials} email={profile.email} />
      </div>
    </div>
  );
}
