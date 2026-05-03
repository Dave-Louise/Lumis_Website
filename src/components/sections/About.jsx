import styles from './About.module.css'

const values = [
  { icon: '◆', title: 'Quality First', desc: 'We never ship anything we wouldn\'t be proud to put our name on.' },
  { icon: '◇', title: 'Fast & Focused', desc: 'Deadlines are respected. Scope creep is not invited.' },
  { icon: '○', title: 'Always Honest', desc: 'We tell you what you need to hear, not what you want to hear.' },
]

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <span className={styles.eyebrow}>About Us</span>
          <h2 className={styles.title}>A small studio with big standards</h2>
          <p className={styles.desc}>
            Founded in 2017, Lumis is an independent digital studio based remotely worldwide.
            We're a tight-knit team of designers, engineers, and strategists who care deeply
            about craft.
          </p>
          <p className={styles.desc}>
            We work with early-stage startups and established brands alike — helping them
            build products people actually love.
          </p>
        </div>

        <div className={styles.right}>
          {values.map((v) => (
            <div key={v.title} className={styles.value}>
              <span className={styles.valueIcon}>{v.icon}</span>
              <div>
                <h3 className={styles.valueTitle}>{v.title}</h3>
                <p className={styles.valueDesc}>{v.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}