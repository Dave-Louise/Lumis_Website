import styles from './Services.module.css'

const services = [
  {
    icon: '◐',
    title: 'Brand Design',
    desc: 'Logos, identity systems, and visual language that make your brand unforgettable.',
    tags: ['Identity', 'Typography', 'Motion'],
  },
  {
    icon: '⬡',
    title: 'Web Development',
    desc: 'Fast, accessible, beautifully engineered websites and web applications.',
    tags: ['React', 'Next.js', 'Node'],
  },
  {
    icon: '◉',
    title: 'Product Strategy',
    desc: 'From zero to launch — we plan, validate, and execute digital products end-to-end.',
    tags: ['UX Research', 'Roadmap', 'Analytics'],
  },
  {
    icon: '◫',
    title: 'Mobile Apps',
    desc: 'Native and cross-platform apps that users actually love to open every day.',
    tags: ['iOS', 'Android', 'React Native'],
  },
]

export default function Services() {
  return (
    <section id="services" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>What We Do</span>
          <h2 className={styles.title}>Services built for<br />modern ambitions</h2>
          <p className={styles.desc}>
            We partner with startups and brands to turn bold ideas into polished digital realities.
          </p>
        </div>

        <div className={styles.grid}>
          {services.map((s) => (
            <div key={s.title} className={styles.card}>
              <span className={styles.cardIcon}>{s.icon}</span>
              <h3 className={styles.cardTitle}>{s.title}</h3>
              <p className={styles.cardDesc}>{s.desc}</p>
              <div className={styles.tags}>
                {s.tags.map(tag => (
                  <span key={tag} className={styles.tag}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}