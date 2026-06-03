"use client";

import { Header } from "@/components/layout/Header";
import { Footer, EmergencyBar } from "@/components/layout/Footer";
import { PageHero } from "@/components/layout/PageHero";
import { AnimatedSection } from "@/components/motion/AnimatedSection";
import { doctors } from "@/lib/data";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const slots = ["8:00 - 12:00", "12:00 - 17:00", "9:00 - 13:00", "—", "8:00 - 16:00"];

export default function TimetablePage() {
  return (
    <>
      <Header />
      <main className="w-full overflow-x-hidden">
        <PageHero
          title="Doctors Timetable"
          subtitle="Check duty hours of doctors in our timetable"
        />
        <section className="mc-section">
          <div className="mc-container overflow-x-auto">
            <AnimatedSection>
              <table className="w-full min-w-[700px] border-collapse bg-white shadow-card">
                <thead>
                  <tr className="bg-mc-blue text-left text-sm uppercase tracking-wide text-white">
                    <th className="px-6 py-4 font-semibold">Doctor</th>
                    <th className="px-6 py-4 font-semibold">Department</th>
                    {days.map((d) => (
                      <th key={d} className="px-4 py-4 font-semibold">
                        {d}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {doctors.slice(0, 8).map((doc, i) => (
                    <tr
                      key={doc.name}
                      className={i % 2 === 0 ? "bg-surface-muted" : "bg-white"}
                    >
                      <td className="border-b border-surface-section px-6 py-4 font-semibold text-text-heading">
                        {doc.name}
                      </td>
                      <td className="border-b border-surface-section px-6 py-4 text-sm text-mc-blue">
                        {doc.role}
                      </td>
                      {days.map((_, di) => (
                        <td
                          key={di}
                          className="border-b border-surface-section px-4 py-4 text-center text-sm text-text"
                        >
                          {slots[(i + di) % slots.length]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </AnimatedSection>
          </div>
        </section>
        <EmergencyBar />
      </main>
      <Footer />
    </>
  );
}
