import React from "react";
import { PortfolioData } from "@/lib/schema";
import { MapPin, Mail, ExternalLink, ArrowUpRight } from "lucide-react";

interface TemplateProps {
  data: PortfolioData;
}

export function QuietTemplate({ data }: TemplateProps) {
  const { profile, experience, education, projects, skills, extras, settings } = data;
  const accentColor = settings.accentColor || "#C85A32";
  const hidden = new Set(settings.hiddenSections || []);

  const sectionOrder = settings.sectionOrder?.length
    ? settings.sectionOrder
    : ["experience", "projects", "education", "skills", "extras"];

  return (
    <div
      className="min-h-screen bg-[#FAF7F2] text-[#1E1B18] font-sans antialiased selection:bg-amber-100 selection:text-amber-900 py-16 px-6 sm:px-12 md:px-20"
      style={{ ["--template-accent" as string]: accentColor }}
    >
      <div className="max-w-3xl mx-auto space-y-20">
        <header className="space-y-6 pt-4 border-b border-[#E8E2D8] pb-14">
          <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-3">
              <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-normal tracking-tight text-[#1E1B18] leading-[1.05]">
                {profile.fullName}
              </h1>
              <p
                className="text-lg sm:text-xl font-medium tracking-tight"
                style={{ color: accentColor }}
              >
                {profile.headline}
              </p>
              {(profile.location || profile.email) && (
                <div className="flex flex-wrap items-center gap-4 text-xs text-[#706A62]">
                  {profile.location && (
                    <span className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" />
                      {profile.location}
                    </span>
                  )}
                  {profile.email && (
                    <a
                      href={`mailto:${profile.email}`}
                      className="flex items-center gap-1.5 hover:underline"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      {profile.email}
                    </a>
                  )}
                </div>
              )}
            </div>

            {profile.avatarUrl && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={profile.avatarUrl}
                alt={profile.fullName}
                className="h-24 w-24 sm:h-28 sm:w-28 rounded-full object-cover border border-[#E8E2D8] shadow-sm shrink-0"
              />
            )}
          </div>

          {profile.bio && (
            <p className="font-serif text-xl sm:text-2xl text-[#3A352F] font-normal leading-relaxed pt-2 italic">
              &ldquo;{profile.bio}&rdquo;
            </p>
          )}

          {profile.socials?.length > 0 && (
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {profile.socials.map((s, idx) => (
                <a
                  key={idx}
                  href={s.url || "#"}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-wider px-3 py-1.5 rounded-full border border-[#DCD5C9] bg-white/70 hover:bg-white text-[#524C44] transition-colors"
                >
                  <span>{s.platform}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
            </div>
          )}
        </header>

        <div className="space-y-20">
          {sectionOrder.map((sectionName) => {
            if (hidden.has(sectionName)) return null;

            if (sectionName === "experience" && experience?.length > 0) {
              return (
                <section key="experience" className="space-y-8">
                  <h2 className="font-serif text-xs font-semibold uppercase tracking-widest text-[#8C8377] pb-2 border-b border-[#E8E2D8]">
                    Experience
                  </h2>
                  <div className="space-y-12">
                    {experience.map((exp) => (
                      <article key={exp.id} className="space-y-3">
                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                          <h3 className="font-serif text-2xl font-normal text-[#1E1B18]">
                            {exp.role}{" "}
                            <span className="font-sans text-base font-normal text-[#706A62]">
                              at {exp.company}
                            </span>
                          </h3>
                          <span className="font-mono text-xs text-[#8C8377] shrink-0">
                            {exp.start} – {exp.end || "Present"}
                          </span>
                        </div>

                        {exp.description && (
                          <p className="text-sm text-[#524C44] leading-relaxed">
                            {exp.description}
                          </p>
                        )}

                        {exp.highlights?.length > 0 && (
                          <ul className="space-y-2 pt-1 text-xs text-[#524C44] pl-4 list-disc marker:text-[#8C8377]">
                            {exp.highlights.map((h, i) => (
                              <li key={i} className="leading-relaxed">
                                {h}
                              </li>
                            ))}
                          </ul>
                        )}
                      </article>
                    ))}
                  </div>
                </section>
              );
            }

            if (sectionName === "projects" && projects?.length > 0) {
              return (
                <section key="projects" className="space-y-8">
                  <h2 className="font-serif text-xs font-semibold uppercase tracking-widest text-[#8C8377] pb-2 border-b border-[#E8E2D8]">
                    Selected Work
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    {projects.map((proj) => (
                      <div
                        key={proj.id}
                        className="group space-y-3 rounded-2xl p-5 border border-[#E8E2D8] bg-white/60 hover:bg-white transition-all shadow-sm"
                      >
                        {proj.imageUrl && (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={proj.imageUrl}
                            alt={proj.title}
                            className="w-full h-44 object-cover rounded-xl border border-[#E8E2D8]"
                          />
                        )}
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-serif text-xl font-normal text-[#1E1B18]">
                            {proj.title}
                          </h3>
                          {proj.link && (
                            <a
                              href={proj.link}
                              target="_blank"
                              rel="noreferrer"
                              className="text-[#706A62] hover:text-[#1E1B18] transition-colors p-1"
                              aria-label={`Visit ${proj.title}`}
                            >
                              <ExternalLink className="h-4 w-4" />
                            </a>
                          )}
                        </div>

                        {proj.role && (
                          <p
                            className="text-xs font-medium"
                            style={{ color: accentColor }}
                          >
                            {proj.role}
                          </p>
                        )}

                        <p className="text-xs text-[#524C44] leading-relaxed">
                          {proj.summary}
                        </p>

                        {proj.tags?.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-2">
                            {proj.tags.map((t, idx) => (
                              <span
                                key={idx}
                                className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#EFE9E0] text-[#706A62]"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              );
            }

            if (sectionName === "education" && education?.length > 0) {
              return (
                <section key="education" className="space-y-6">
                  <h2 className="font-serif text-xs font-semibold uppercase tracking-widest text-[#8C8377] pb-2 border-b border-[#E8E2D8]">
                    Education
                  </h2>
                  <div className="space-y-6">
                    {education.map((edu) => (
                      <div
                        key={edu.id}
                        className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
                      >
                        <div>
                          <h3 className="font-serif text-xl font-normal text-[#1E1B18]">
                            {edu.school}
                          </h3>
                          <p className="text-xs text-[#524C44] mt-0.5">
                            {edu.degree}
                            {edu.field ? ` in ${edu.field}` : ""}
                          </p>
                          {edu.notes && (
                            <p className="text-xs text-[#8C8377] italic mt-1">
                              {edu.notes}
                            </p>
                          )}
                        </div>
                        <span className="font-mono text-xs text-[#8C8377] shrink-0">
                          {edu.start} – {edu.end || "Present"}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              );
            }

            if (sectionName === "skills" && skills?.length > 0) {
              return (
                <section key="skills" className="space-y-6">
                  <h2 className="font-serif text-xs font-semibold uppercase tracking-widest text-[#8C8377] pb-2 border-b border-[#E8E2D8]">
                    Capabilities & Focus
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <span
                        key={skill.id}
                        className="text-xs font-medium px-3.5 py-1.5 rounded-full border border-[#DCD5C9] bg-white text-[#3A352F]"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </section>
              );
            }

            if (sectionName === "extras" && extras?.length > 0) {
              return (
                <section key="extras" className="space-y-6">
                  <h2 className="font-serif text-xs font-semibold uppercase tracking-widest text-[#8C8377] pb-2 border-b border-[#E8E2D8]">
                    Recognition & Certifications
                  </h2>
                  <div className="space-y-4">
                    {extras.map((ex) => (
                      <div
                        key={ex.id}
                        className="flex items-baseline justify-between gap-4 py-2 border-b border-[#E8E2D8]/60"
                      >
                        <div>
                          <h3 className="text-sm font-medium text-[#1E1B18]">
                            {ex.title}
                          </h3>
                          {ex.subtitle && (
                            <p className="text-xs text-[#706A62] mt-0.5">
                              {ex.subtitle}
                            </p>
                          )}
                        </div>
                        {ex.date && (
                          <span className="font-mono text-xs text-[#8C8377] shrink-0">
                            {ex.date}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              );
            }

            return null;
          })}
        </div>

        <footer className="pt-16 pb-8 border-t border-[#E8E2D8] flex flex-col sm:flex-row items-center justify-between text-xs text-[#8C8377] gap-4">
          <span>{profile.fullName}</span>
          <span className="font-mono text-[11px]">
            Published with Folio
          </span>
        </footer>
      </div>
    </div>
  );
}
