import { motion } from 'framer-motion'
import { ArrowUpRight, Braces, Code2, GitBranch } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'

const codingHighlights = [
  {
    title: 'Problem Solving',
    description: 'Building a strong foundation in data structures and algorithms.',
    icon: Code2,
  },
  {
    title: 'Languages',
    description: 'Writing code with C++, Java, JavaScript, and Python.',
    icon: Braces,
  },
  {
    title: 'Building',
    description: 'Applying ideas through practical web and software projects.',
    icon: GitBranch,
  },
]

export default function Coding() {
  return (
    <section id="coding" className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">Coding</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Thinking in Code
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-300">
            Strengthening problem-solving fundamentals and turning ideas into practical projects.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {codingHighlights.map((item, index) => {
            const Icon = item.icon

            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.07 }}
                className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur-sm transition hover:-translate-y-1 hover:border-cyan-400/40 hover:shadow-[0_0_35px_rgba(34,211,238,0.12)]"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/20 to-violet-500/20 text-cyan-300">
                  <Icon size={22} />
                </div>
                <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate-300">{item.description}</p>
              </motion.article>
            )
          })}
        </div>

        <div className="mt-8 flex justify-center">
          <a
            href="https://github.com/rajivraj3"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-cyan-500/10"
          >
            <FaGithub size={17} />
            Explore my GitHub
            <ArrowUpRight size={16} className="text-cyan-300" />
          </a>
        </div>
      </div>
    </section>
  )
}
