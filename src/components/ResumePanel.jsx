import { motion, AnimatePresence } from "framer-motion";

import { useAtomValue } from "jotai";

import { activeSectionAtom } from "../store/portfolioStore";

import { resume } from "../data/resume";

export default function ResumePanel() {
  const active = useAtomValue(activeSectionAtom);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={active}
        initial={{
          opacity: 0,
          x: 30,
        }}
        animate={{
          opacity: 1,
          x: 0,
        }}
        exit={{
          opacity: 0,
          x: 30,
        }}
        transition={{
          duration: 0.3,
        }}
      >
        <div
          className="
      absolute
      right-8
      top-8
      z-20
      w-100
      rounded-3xl
      border
      border-zinc-800
      bg-zinc-950/50
      backdrop-blur-2xl
      shadow-[0_0_80px_rgba(0,0,0,0.7)]
      p-6
      text-zinc-100
    "
        >
          {active === "hero" && (
            <>
              <h1 className="text-4xl font-bold text-amber-500">
                {resume.personal.name}
              </h1>

              <p className="mt-2 text-zinc-400">{resume.personal.title}</p>
            </>
          )}

          {active === "education" && (
            <>
              <h2 className="mb-4 text-3xl font-semibold text-amber-400">
                Education
              </h2>

              <div
                className="
        rounded-xl
        border
        border-zinc-800
        p-4
      "
              >
                <h3 className="font-semibold">Bachelor of Technology</h3>

                <p className="text-zinc-400">Computer Science Engineering</p>

                <p className="mt-2">Ajay Kumar Garg Engineering College</p>

                <p className="text-zinc-500">2017 - 2021</p>
              </div>
            </>
          )}

          {active === "skills" && (
            <>
              <h2 className="mb-4 text-3xl font-semibold text-amber-400 ">
                Skills
              </h2>

              <div className="flex flex-wrap gap-2">
                {resume.skills.map((skill) => (
                  <span
                    key={skill}
                    className="
                  rounded-full
                  border
                  border-zinc-700
                  px-3
                  py-1
                "
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </>
          )}

          {active === "projects" && (
            <>
              <h2 className="mb-4 text-3xl font-semibold text-amber-400">
                Projects
              </h2>

              {resume.projects.map((project) => (
                <div key={project.name} className="mb-4">
                  <h3 className="font-semibold">{project.name}</h3>

                  <p className="text-zinc-400">{project.impact}</p>
                </div>
              ))}
            </>
          )}

          {active === "experience" && (
            <>
              <h2 className="mb-4 text-3xl font-semibold text-amber-400">
                Experience
              </h2>

              {resume.experience.map((item) => (
                <div
                  key={item.company}
                  className="
          mb-4
          rounded-xl
          border
          border-zinc-800
          p-4
        "
                >
                  <h3 className="font-semibold">{item.company}</h3>

                  <p className="text-zinc-400">{item.role}</p>

                  <p className="mb-3 text-sm text-zinc-500">{item.duration}</p>

                  {item.achievements.map((a) => (
                    <p key={a} className="text-sm text-zinc-300">
                      • {a}
                    </p>
                  ))}
                </div>
              ))}
            </>
          )}

          {active === "contact" && (
            <>
              <h2 className="mb-4 text-3xl font-semibold text-amber-400">
                Contact
              </h2>

              <div className="space-y-3">
                <a
                  href="mailto:yash.pundhir.prof@gmail.com"
                  className="block text-zinc-300 hover:text-amber-500"
                >
                  - yash.pundhir.prof@gmail.com
                </a>
                <a
                  href="https://github.com/yashPundhir"
                  target="_blank"
                  className="block text-zinc-300 hover:text-amber-500"
                >
                  - GitHub
                </a>
                <a
                  href="https://linkedin.com/in/yash-pundhir-sj"
                  target="_blank"
                  className="block text-zinc-300 hover:text-amber-500"
                >
                  - LinkedIn
                </a>
                <p className="text-zinc-400">- Delhi, India</p>
                <span>Currently Open To Opportunities</span>
              </div>
            </>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
