import React from "react";
import { PortfolioData } from "@/lib/schema";
import { MapPin, Mail, ExternalLink, ArrowUpRight, Award, GraduationCap, Briefcase, Sparkles } from "lucide-react";

interface TemplateProps {
  data: PortfolioData;
}

export function BentoTemplate({ data }: TemplateProps) {
  const { profile, experience, education, projects, skills, extras, settings } = data;
  const accentColor = settings.accentColor || "#2563EB";
  const hidden = new Set(settings.hiddenSections || []);

  const sectionOrder = settings.sectionOrder?.length
    ? settings.sectionOrder
    : ["projects", "experience", "skills", "education", "extras"];

  return (
    <div
      className="min-h-screen bg-[#F6F6F8] text-[#111827] font-sans antialiased selection:bg-blue-100 selection:text-blue-900 py-12 px-5 sm:px-10 md:px-16"
      style={{ ["--template-accent" as string]: accentColor }}
    >
      <div className="max-w-5xl mx-auto space-y-6">
        {/* ================================================================== */}
        {/* Bento Hero Header Block */}
        {/* ================================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Main Profile Card (8 cols) */}
          <header className="md:col-span-8 rounded-[28px] border border-[#E5E7EB] bg-white p-7 sm:p-10 shadow-sm flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                {profile.avatarUrl ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={profile.avatarUrl}
                    alt={profile.fullName}
                    className="h-16 w-16 sm:h-20 sm:w-20 rounded-[20px] object-cover border-2 border-white shadow-md shrink-0"
                  />
                ) : (
                  <div
                    className="h-16 w-16 rounded-[20px] text-white flex items-center justify-center font-serif text-2xl font-bold shadow-md"
                    style={{ backgroundColor: accentColor }}
                  >
                    {profile.fullName.charAt(0)}
                  </div>
                )}
                <div>
                  <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900">
                    {profile.fullName}
                  </h1>
                  <p
                    className="text-sm sm:text-base font-medium mt-0.5"
                    style={{ color: accentColor }}
                  >
                    {profile.headline}
                  </p>
                </div>
              </div>

              {profile.bio && (
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed pt-2">
                  {profile.bio}
                </p>
              )}
            </div>

            <div className="pt-6 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4">
              {(profile.location || profile.email) && (
                <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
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
              )}

              {profile.socials?.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  {profile.socials.map((s, idx) => (
                    <a
                      key={idx}
                      href={s.url || "#"}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors"
                    >
                      <span>{s.platform}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </header>

          {/* Quick Metrics / Status Card (4 cols) */}
          <div className="md:col-span-4 rounded-[28px] border border-[#E5E7EB] bg-white p-7 shadow-sm flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-gray-400 font-semibold">
                Overview
              </span>
              <div className="mt-4 space-y-4">
                {projects?.length > 0 && (
                  <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-100">
                    <p className="text-xs text-gray-500 font-medium">Portfolio Projects</p>
                    <p className="text-2xl font-bold text-gray-900 mt-0.5">{projects.length}</p>
                  </div>
                )}
                {experience?.length > 0 && (
                  <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-100">
                    <p className="text-xs text-gray-500 font-medium">Recent Role</p>
                    <p className="text-sm font-semibold text-gray-900 mt-0.5 truncate">
                      {experience[0].role}
                    </p>
                    <p className="text-xs text-gray-500">{experience[0].company}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between text-xs text-gray-400 font-mono">
              <span>Bento Edition</span>
              <span className="inline-block h-2 w-2 rounded-full" style={{ backgroundColor: accentColor }} />
            </div>
          </div>
        </div>

        {/* ================================================================== */}
        {/* Dynamic Ordered Bento Modules */}
        {/* ================================================================== */}
        <div className="space-y-6">
          {sectionOrder.map((sectionName) => {
            if (hidden.has(sectionName)) return null;

            // 1. Projects (Hero Bento Grid)
            if (sectionName === "projects" && projects?.length > 0) {
              return (
                <section key="projects" className="space-y-4">
                  <div className="flex items-center justify-between px-1">
                    <h2 className="text-lg font-bold text-gray-900 tracking-tight flex items-center gap-2">
                      <Sparkles className="h-4 w-4" style={{ color: accentColor }} />
                      Featured Work & Projects
                    </h2>
                    <span className="text-xs text-gray-400 font-mono">{projects.length} entries</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {projects.map((proj, idx) => (
                      <div
                        key={proj.id}
                        className={`rounded-[26px] border border-[#E5E7EB] bg-white p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group ${
                          idx === 0 && projects.length >= 3 ? "md:col-span-2 lg:col-span-2" : ""
                        }`}
                      >
                        <div className="space-y-4">
                          {proj.imageUrl && (
                            <div className="overflow-hidden rounded-2xl border border-gray-100">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={proj.imageUrl}
                                alt={proj.title}
                                className={`w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                                  idx === 0 && projects.length >= 3 ? "h-64 sm:h-72" : "h-44"
                                }`}
                              />
                            </div>
                          )}

                          <div className="space-y-2">
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="text-xl font-bold text-gray-900">
                                {proj.title}
                              </h3>
                              {proj.link && (
                                <a
                                  href={proj.link}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="text-gray-400 hover:text-gray-900 transition-colors p-1"
                                >
                                  <ExternalLink className="h-4 w-4" />
                                </a>
                              )}
                            </div>

                            {proj.role && (
                              <p
                                className="text-xs font-semibold uppercase tracking-wider"
                                style={{ color: accentColor }}
                              >
                                {proj.role}
                              </p>
                            )}

                            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                              {proj.summary}
                            </p>
                          </div>
                        </div>

                        {proj.tags?.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-4 border-t border-gray-100 mt-4">
                            {proj.tags.map((t, i) => (
                              <span
                                key={i}
                                className="text-[10px] font-medium px-2.5 py-1 rounded-full bg-gray-100 text-gray-600"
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

            // 2. Experience Bento Grid
            if (sectionName === "experience" && experience?.length > 0) {
              return (
                <section key="experience" className="space-y-4">
                  <div className="flex items-center justify-between px-1">
                    <h2 className="text-lg font-bold text-gray-900 tracking-tight flex items-center gap-2">
                      <Briefcase className="h-4 w-4" style={{ color: accentColor }} />
                      Professional Experience
                    </h2>
                  </div>

                  <div className="rounded-[28px] border border-[#E5E7EB] bg-white p-7 sm:p-9 shadow-sm divide-y divide-gray-100">
                    {experience.map((exp) => (
                      <div key={exp.id} className="py-6 first:pt-0 last:pb-0 space-y-2">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                          <h3 className="text-base font-bold text-gray-900">
                            {exp.role}{" "}
                            <span className="font-normal text-gray-500">at {exp.company}</span>
                          </h3>
                          <span className="text-xs font-mono text-gray-400 bg-gray-50 px-2.5 py-1 rounded-full border border-gray-100 shrink-0">
                            {exp.start} – {exp.end || "Present"}
                          </span>
                        </div>

                        {exp.description && (
                          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                            {exp.description}
                          </p>
                        )}

                        {exp.highlights?.length > 0 && (
                          <ul className="text-xs text-gray-600 space-y-1.5 pt-1 pl-4 list-disc marker:text-gray-400">
                            {exp.highlights.map((h, i) => (
                              <li key={i}>{h}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              );
            }

            // 3. Skills Cloud Module
            if (sectionName === "skills" && skills?.length > 0) {
              return (
                <section key="skills" className="space-y-4">
                  <h2 className="text-lg font-bold text-gray-900 tracking-tight px-1">
                    Technical Stack & Expertise
                  </h2>
                  <div className="rounded-[26px] border border-[#E5E7EB] bg-white p-6 sm:p-8 shadow-sm">
                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill) => (
                        <div
                          key={skill.id}
                          className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-gray-50 border border-gray-200 text-xs font-medium text-gray-800 shadow-sm"
                        >
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: accentColor }}
                          />
                          <span>{skill.name}</span>
                          {skill.group && (
                            <span className="text-[10px] text-gray-400 font-mono">
                              ({skill.group})
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              );
            }

            // 4. Education & Extras Combined Row
            if (
              (sectionName === "education" && education?.length > 0) ||
              (sectionName === "extras" && extras?.length > 0)
            ) {
              return (
                <div key={sectionName} className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {sectionName === "education" && education?.length > 0 && (
                    <div className="rounded-[26px] border border-[#E5E7EB] bg-white p-6 sm:p-7 shadow-sm space-y-4">
                      <div className="flex items-center gap-2 text-gray-900 font-bold text-base">
                        <GraduationCap className="h-4 w-4" style={{ color: accentColor }} />
                        <span>Education</span>
                      </div>
                      <div className="space-y-4">
                        {education.map((edu) => (
                          <div key={edu.id} className="text-xs space-y-1">
                            <div className="flex justify-between items-baseline font-semibold text-gray-900">
                              <span>{edu.school}</span>
                              <span className="font-mono text-[11px] text-gray-400">
                                {edu.start} – {edu.end || "Present"}
                              </span>
                            </div>
                            <p className="text-gray-600">
                              {edu.degree} {edu.field ? `in ${edu.field}` : ""}
                            </p>
                            {edu.notes && <p className="text-gray-400 italic">{edu.notes}</p>}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {sectionName === "extras" && extras?.length > 0 && (
                    <div className="rounded-[26px] border border-[#E5E7EB] bg-white p-6 sm:p-7 shadow-sm space-y-4">
                      <div className="flex items-center gap-2 text-gray-900 font-bold text-base">
                        <Award className="h-4 w-4" style={{ color: accentColor }} />
                        <span>Honors & Accreditations</span>
                      </div>
                      <div className="space-y-4">
                        {extras.map((ex) => (
                          <div key={ex.id} className="text-xs space-y-1">
                            <div className="flex justify-between items-baseline font-semibold text-gray-900">
                              <span>{ex.title}</span>
                              {ex.date && (
                                <span className="font-mono text-[11px] text-gray-400">
                                  {ex.date}
                                </span>
                              )}
                            </div>
                            {ex.subtitle && <p className="text-gray-600">{ex.subtitle}</p>}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return null;
          })}
        </div>

        {/* Bento Footer */}
        <footer className="pt-12 pb-6 flex items-center justify-between text-xs text-gray-400 font-mono">
          <span>{profile.fullName}</span>
          <span>Built with Folio Bento</span>
        </footer>
      </div>
    </div>
  );
}
