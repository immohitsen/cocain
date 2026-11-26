import React from "react";
import { PortfolioData } from "@/lib/schema";
import { MapPin, Mail, ExternalLink, ArrowUpRight, Calendar, Briefcase, GraduationCap, Award, CheckCircle } from "lucide-react";

interface TemplateProps {
  data: PortfolioData;
}

export function TimelineTemplate({ data }: TemplateProps) {
  const { profile, experience, education, projects, skills, extras, settings } = data;
  const accentColor = settings.accentColor || "#059669";
  const hidden = new Set(settings.hiddenSections || []);

  const sectionOrder = settings.sectionOrder?.length
    ? settings.sectionOrder
    : ["experience", "education", "projects", "skills", "extras"];

  return (
    <div
      className="min-h-screen bg-[#FBFBFA] text-[#191919] font-sans antialiased selection:bg-emerald-100 selection:text-emerald-900 py-16 px-6 sm:px-12 md:px-20"
      style={{ ["--template-accent" as string]: accentColor }}
    >
      <div className="max-w-4xl mx-auto space-y-16">
        {/* ================================================================== */}
        {/* Clean Executive Profile Header */}
        {/* ================================================================== */}
        <header className="border-b border-gray-200/80 pb-10 space-y-5">
          <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900">
                {profile.fullName}
              </h1>
              <p
                className="text-lg sm:text-xl font-semibold tracking-tight"
                style={{ color: accentColor }}
              >
                {profile.headline}
              </p>
            </div>

            {profile.avatarUrl ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={profile.avatarUrl}
                alt={profile.fullName}
                className="h-20 w-20 rounded-2xl object-cover border border-gray-200 shadow-sm shrink-0"
              />
            ) : (
              <div
                className="h-20 w-20 rounded-2xl text-white flex items-center justify-center font-bold text-2xl shadow-sm shrink-0"
                style={{ backgroundColor: accentColor }}
              >
                {profile.fullName.charAt(0)}
              </div>
            )}
          </div>

          {/* Quick contact and socials */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 font-medium">
              {profile.location && (
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" />
                  {profile.location}
                </span>
              )}
              {profile.email && (
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-1.5 hover:text-gray-900 transition-colors"
                >
                  <Mail className="h-3.5 w-3.5" />
                  {profile.email}
                </a>
              )}
            </div>

            {profile.socials?.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                {profile.socials.map((s, idx) => (
                  <a
                    key={idx}
                    href={s.url || "#"}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-mono font-medium px-2.5 py-1 rounded-md border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 transition-colors"
                  >
                    <span>{s.platform}</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {profile.bio && (
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed pt-2">
              {profile.bio}
            </p>
          )}
        </header>

        {/* ================================================================== */}
        {/* Dynamic Ordered Timeline Sections */}
        {/* ================================================================== */}
        <div className="space-y-16">
          {sectionOrder.map((sectionName) => {
            if (hidden.has(sectionName)) return null;

            // 1. Timeline Career Experience
            if (sectionName === "experience" && experience?.length > 0) {
              return (
                <section key="experience" className="space-y-8">
                  <div className="flex items-center gap-2 border-b border-gray-200 pb-3">
                    <Briefcase className="h-5 w-5" style={{ color: accentColor }} />
                    <h2 className="text-xl font-bold tracking-tight text-gray-900">
                      Career Progression
                    </h2>
                  </div>

                  <div className="relative pl-6 sm:pl-8 border-l-2 border-gray-200 space-y-10 ml-2">
                    {experience.map((exp) => (
                      <div key={exp.id} className="relative space-y-2 group">
                        {/* Node bullet */}
                        <div
                          className="absolute -left-[31px] sm:-left-[39px] top-1.5 h-4 w-4 rounded-full border-4 border-[#FBFBFA]"
                          style={{ backgroundColor: accentColor }}
                        />

                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                          <div>
                            <h3 className="text-base sm:text-lg font-bold text-gray-900">
                              {exp.role}
                            </h3>
                            <p
                              className="text-xs sm:text-sm font-semibold"
                              style={{ color: accentColor }}
                            >
                              {exp.company}
                            </p>
                          </div>
                          <span className="font-mono text-xs font-medium text-gray-500 bg-gray-100 px-2.5 py-0.5 rounded-full shrink-0">
                            {exp.start} – {exp.end || "Present"}
                          </span>
                        </div>

                        {exp.description && (
                          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed pt-1">
                            {exp.description}
                          </p>
                        )}

                        {exp.highlights?.length > 0 && (
                          <ul className="space-y-1.5 pt-2 text-xs text-gray-600 pl-4 list-disc marker:text-gray-400">
                            {exp.highlights.map((h, i) => (
                              <li key={i} className="leading-relaxed">
                                {h}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              );
            }

            // 2. Timeline Education
            if (sectionName === "education" && education?.length > 0) {
              return (
                <section key="education" className="space-y-8">
                  <div className="flex items-center gap-2 border-b border-gray-200 pb-3">
                    <GraduationCap className="h-5 w-5" style={{ color: accentColor }} />
                    <h2 className="text-xl font-bold tracking-tight text-gray-900">
                      Academic Background
                    </h2>
                  </div>

                  <div className="relative pl-6 sm:pl-8 border-l-2 border-gray-200 space-y-8 ml-2">
                    {education.map((edu) => (
                      <div key={edu.id} className="relative space-y-1.5">
                        <div
                          className="absolute -left-[31px] sm:-left-[39px] top-1.5 h-3.5 w-3.5 rounded-full border-4 border-[#FBFBFA] bg-gray-400"
                        />

                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                          <h3 className="text-base font-bold text-gray-900">
                            {edu.school}
                          </h3>
                          <span className="font-mono text-xs text-gray-500 shrink-0">
                            {edu.start} – {edu.end || "Present"}
                          </span>
                        </div>

                        <p className="text-xs sm:text-sm font-medium text-gray-700">
                          {edu.degree}
                          {edu.field ? ` in ${edu.field}` : ""}
                        </p>

                        {edu.notes && (
                          <p className="text-xs text-gray-500 italic pt-0.5">
                            {edu.notes}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              );
            }

            // 3. Projects along timeline
            if (sectionName === "projects" && projects?.length > 0) {
              return (
                <section key="projects" className="space-y-6">
                  <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                    <h2 className="text-xl font-bold tracking-tight text-gray-900">
                      Key Deliverables & Initiatives
                    </h2>
                    <span className="text-xs text-gray-400 font-mono">{projects.length} deliverables</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {projects.map((proj) => (
                      <div
                        key={proj.id}
                        className="rounded-2xl border border-gray-200 bg-white p-5 space-y-3 shadow-sm hover:border-gray-300 transition-colors"
                      >
                        {proj.imageUrl && (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={proj.imageUrl}
                            alt={proj.title}
                            className="w-full h-36 object-cover rounded-xl border border-gray-100"
                          />
                        )}

                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-base font-bold text-gray-900">
                            {proj.title}
                          </h3>
                          {proj.link && (
                            <a
                              href={proj.link}
                              target="_blank"
                              rel="noreferrer"
                              className="text-gray-400 hover:text-gray-900 p-1"
                            >
                              <ExternalLink className="h-4 w-4" />
                            </a>
                          )}
                        </div>

                        {proj.role && (
                          <p
                            className="text-xs font-semibold"
                            style={{ color: accentColor }}
                          >
                            {proj.role}
                          </p>
                        )}

                        <p className="text-xs text-gray-600 leading-relaxed">
                          {proj.summary}
                        </p>

                        {proj.tags?.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {proj.tags.map((t, idx) => (
                              <span
                                key={idx}
                                className="text-[10px] font-mono px-2 py-0.5 rounded bg-gray-100 text-gray-600"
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

            // 4. Skills Section
            if (sectionName === "skills" && skills?.length > 0) {
              return (
                <section key="skills" className="space-y-4">
                  <h2 className="text-xl font-bold tracking-tight text-gray-900 border-b border-gray-200 pb-3">
                    Core Competencies
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <span
                        key={skill.id}
                        className="text-xs font-medium px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-gray-800"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </section>
              );
            }

            // 5. Extras / Honors
            if (sectionName === "extras" && extras?.length > 0) {
              return (
                <section key="extras" className="space-y-4">
                  <div className="flex items-center gap-2 border-b border-gray-200 pb-3">
                    <Award className="h-5 w-5" style={{ color: accentColor }} />
                    <h2 className="text-xl font-bold tracking-tight text-gray-900">
                      Certifications & Accreditations
                    </h2>
                  </div>

                  <div className="space-y-3">
                    {extras.map((ex) => (
                      <div
                        key={ex.id}
                        className="flex justify-between items-baseline py-2 border-b border-gray-100"
                      >
                        <div>
                          <h3 className="text-sm font-semibold text-gray-900">
                            {ex.title}
                          </h3>
                          {ex.subtitle && (
                            <p className="text-xs text-gray-500 mt-0.5">
                              {ex.subtitle}
                            </p>
                          )}
                        </div>
                        {ex.date && (
                          <span className="font-mono text-xs text-gray-400 shrink-0">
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

        {/* Timeline Footer */}
        <footer className="pt-12 pb-6 border-t border-gray-200 flex items-center justify-between text-xs text-gray-400 font-mono">
          <span>{profile.fullName}</span>
          <span>Folio Timeline Edition</span>
        </footer>
      </div>
    </div>
  );
}
