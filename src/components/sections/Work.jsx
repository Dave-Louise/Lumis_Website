import styles from './Work.module.css'

const projects = [
  {
    tag: 'Web App',
    title: 'Flux Dashboard',
    desc: 'A real-time analytics platform serving 50k+ daily users with live data visualization.',
    color: '#7c6bff',
    num: '01',
  },
  {
    tag: 'Mobile',
    title: 'Zeno Wallet',
    desc: 'A crypto wallet app redesigned for simplicity — 4.9★ on the App Store.',
    color: '#ff6b9d',
    num: '02',
  },
  {
    tag: 'Brand + Web',
    title: 'Solara Energy',
    desc: 'Full brand identity and marketing site for a next-gen clean energy startup.',
    color: '#6bffd4',
    num: '03',
  },
]

export default function Work() {
  return (
    <section id="work" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Selected Work</span>
          <h2 className={styles.title}>Projects we're proud of</h2>
        </div>

        <div className={styles.list}>
          {projects.map((p) => (
            <div key={p.title} className={styles.item}>
              <div className={styles.meta}>
                <span className={styles.num}>{p.num}</span>
                <span className={styles.tag} style={{ color: p.color }}>{p.tag}</span>
              </div>
              <div className={styles.info}>
                <h3 className={styles.projectTitle}>{p.title}</h3>
                <p className={styles.projectDesc}>{p.desc}</p>
              </div>
              <div className={styles.preview} style={{ '--c': p.color }}>
                <div className={styles.previewDot} />
              </div>
              <span className={styles.arrow}>→</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}