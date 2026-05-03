import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.bg}>
        <div className={styles.orb1} />
        <div className={styles.orb2} />
        <div className={styles.grid} />
      </div>

      <div className={styles.content}>
        <div className={styles.badge}>✦ Digital Studio</div>
        <h1 className={styles.title}>
          We build things
          <br />
          <span className={styles.gradient}>worth experiencing</span>
        </h1>
        <p className={styles.sub}>
          A creative studio crafting bold digital products—from concept to code.
          Strategy, design, and engineering under one roof.
        </p>
        <div className={styles.actions}>
          <a href="#work" className={styles.btnPrimary}>See Our Work</a>
          <a href="#contact" className={styles.btnGhost}>Start a Project →</a>
        </div>

        <div className={styles.stats}>
          {[['120+', 'Projects'], ['8', 'Years'], ['40+', 'Clients']].map(([num, label]) => (
            <div key={label} className={styles.stat}>
              <span className={styles.statNum}>{num}</span>
              <span className={styles.statLabel}>{label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.scrollHint}>
        <div className={styles.scrollDot} />
        <span>Scroll</span>
      </div>
    </section>
  )
}