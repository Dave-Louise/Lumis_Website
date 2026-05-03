import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.logo}>◈ Lumis</span>
          <p>Crafting digital experiences that push boundaries.</p>
        </div>
        <div className={styles.links}>
          <div className={styles.col}>
            <h4>Product</h4>
            <a href="#services">Services</a>
            <a href="#work">Our Work</a>
            <a href="#about">About</a>
          </div>
          <div className={styles.col}>
            <h4>Connect</h4>
            <a href="#contact">Contact</a>
            <a href="#">Twitter</a>
            <a href="#">LinkedIn</a>
          </div>
        </div>
      </div>
      <div className={styles.bottom}>
        <span>© 2025 Lumis. All rights reserved.</span>
      </div>
    </footer>
  )
}