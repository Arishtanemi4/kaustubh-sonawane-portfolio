import { ReactTyped } from 'react-typed';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import Prompt from './components/Prompt';
import Section from './components/Section';
import ContactList from './components/ContactList';
import ProjectCard from './components/ProjectCard';
import Highlight from './components/Highlight';
import {
  typedStrings,
  about,
  experience,
  achievements,
  projects,
  skills,
  education,
} from './data/portfolio';

function App() {
  return (
    <div className="min-h-screen p-4 md:p-8 max-w-4xl mx-auto">
      {/* --- HEADER --- */}
      <header className="mb-12">
        <Prompt command="./init_sequence.sh" />
        <div className="text-lg md:text-xl pl-4 border-l-2 border-term-gray/30 min-h-[3.5rem]">
          <ReactTyped
            strings={typedStrings}
            typeSpeed={40}
            backSpeed={20}
            loop={false}
            cursorChar="|"
            showCursor={true}
          />
        </div>
        <div className="mt-6 pl-4 text-sm">
          <ContactList ids={['email', 'phone-uk', 'linkedin', 'github']} />
        </div>
      </header>

      <main className="space-y-16">
        {/* --- ABOUT --- */}
        <Section id="about" path="~/about" command="cat summary.txt">
          <div className="text-term-white space-y-4">
            <p>
              <span className="text-term-cyan">Currently:</span> {about.current}
            </p>
            <p>
              <span className="text-term-cyan">Availability:</span> {about.availability}
            </p>
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <dl className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            {about.stats.map((s) => (
              <div key={s.label} className="border border-term-gray/50 p-3 bg-term-bg/50">
                <dt className="text-2xl text-term-cyan">{s.value}</dt>
                <dd className="text-xs text-term-gray">{s.label}</dd>
              </div>
            ))}
          </dl>
        </Section>

        {/* --- EXPERIENCE --- */}
        <section id="experience">
          <Prompt path="~/work_history" command="cat career.log" />
          <div className="pl-2 relative border-l border-term-gray/30 ml-2">
            <div className="pl-6 relative">
              <div className="absolute w-3 h-3 bg-term-cyan rounded-full -left-[7px] top-1.5"></div>
              <h3 className="text-xl text-term-cyan">{experience.company}</h3>
              <span className="text-term-cyan">
                [{experience.period}] : {experience.location}
              </span>
              <h4 className="text-term-green font-bold mt-1">Role: {experience.role}</h4>
              <p className="text-term-white text-sm mt-2">
                <Highlight text={experience.intro} />
              </p>

              <div className="mt-4 space-y-5">
                {experience.groups.map((g) => (
                  <div key={g.title}>
                    <h5 className="text-term-green">{g.title}</h5>
                    <ul className="list-disc list-outside text-term-white ml-5 mt-1 space-y-1 text-sm">
                      {g.items.map((item) => (
                        <li key={item}>
                          <Highlight text={item} />
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* --- ACHIEVEMENTS --- */}
        <Section id="achievements" path="~/achievements" command="ls -l --trophies">
          <ul className="space-y-4">
            {achievements.map((a) => (
              <li key={a.title} className="border-l-2 border-term-green pl-4">
                <h3 className="text-term-cyan">
                  {a.href ? (
                    <a href={a.href} target="_blank" rel="noopener noreferrer" className="hover:underline">
                      {a.title} ↗
                    </a>
                  ) : (
                    a.title
                  )}
                </h3>
                <p className="text-sm text-term-white">{a.detail}</p>
              </li>
            ))}
          </ul>
        </Section>

        {/* --- PROJECTS --- */}
        <Section id="projects" path="~/projects" command="git log --featured">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {projects.map((p) => (
              <ProjectCard key={p.name} project={p} />
            ))}
          </div>
          <a
            href="https://github.com/Arishtanemi4?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-4 text-term-green hover:text-term-cyan transition-colors"
          >
            [see all repositories on GitHub ↗]
          </a>
        </Section>

        {/* --- SKILLS --- */}
        <Section id="skills" path="~/skills" command="./run_diagnostics.sh --full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {skills.map((s) => (
              <div key={s.title} className="border border-term-gray/50 p-4 bg-term-bg/50">
                <h3 className="text-term-cyan mb-2 border-b border-term-gray/30 pb-1">[{s.title}]</h3>
                <p className="text-sm text-term-white">{s.items}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* --- EDUCATION --- */}
        <Section id="education" path="~/education" command="cat credentials.json">
          <div className="space-y-6">
            {education.map((e) => (
              <div key={e.title}>
                <div className="flex flex-col sm:flex-row sm:justify-between text-term-cyan">
                  <h3>{e.title}</h3>
                  <span>[{e.period}]</span>
                </div>
                <div className="text-term-white">{e.place}</div>
                <div className="text-sm text-term-white mt-1">{e.note}</div>
              </div>
            ))}
          </div>
        </Section>
      </main>

      {/* --- FOOTER / CONTACT --- */}
      <footer id="contact" className="mt-20 border-t border-term-gray/30 pt-6 pb-10">
        <Prompt command="exit" />
        <div className="pl-4 mt-4">
          <div className="flex flex-wrap items-center gap-6 mb-4">
            <span className="text-term-white"># Session terminated. Connect via:</span>
            <div className="flex gap-6 text-xl">
              <a
                href="https://www.linkedin.com/in/kaustubhson4"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hover:text-term-cyan transition-colors"
              >
                <FaLinkedin />
              </a>
              <a
                href="https://github.com/Arishtanemi4"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="hover:text-term-cyan transition-colors"
              >
                <FaGithub />
              </a>
            </div>
          </div>
          <ContactList showCopyAll />
        </div>
      </footer>
    </div>
  );
}

export default App;
