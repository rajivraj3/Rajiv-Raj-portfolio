import { motion } from 'framer-motion'
import { SiGeeksforgeeks, SiLeetcode } from 'react-icons/si'

const codingProfiles = [
  {
    title: 'LeetCode',
    href: 'https://leetcode.com/u/DivRajiv312/',
    icon: SiLeetcode,
    color: '#FFA116',
  },
  {
    title: 'GeeksforGeeks',
    href: 'https://www.geeksforgeeks.org/profile/rajivraj123',
    icon: SiGeeksforgeeks,
    color: '#2F8D46',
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

        <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2">
          {codingProfiles.map((item, index) => {
            const Icon = item.icon

            return (
              <motion.a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit my ${item.title} profile (opens in a new tab)`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.07 }}
                className="flex min-h-40 items-center justify-center gap-4 rounded-3xl border border-white/10 bg-slate-900/70 p-6 text-white backdrop-blur-sm transition hover:-translate-y-1 hover:border-cyan-400/40 hover:shadow-[0_0_35px_rgba(34,211,238,0.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
              >
                <Icon aria-hidden="true" size={40} style={{ color: item.color }} />
                <span className="text-xl font-semibold">{item.title}</span>
              </motion.a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
