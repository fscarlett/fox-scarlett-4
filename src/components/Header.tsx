import clsx from 'clsx'
import styles from '../styles/Header.module.css'
import Link from 'next/link'

export default function Header() {
  return (
    <header className={styles['header']}>
      <div className={styles['container']}>
        <a className={styles['logo']} href='#top'>
          FS
        </a>
        <ul className={styles.nav}>
          <li>
            <a href='#work' className={styles['nav-item']}>
              Work
            </a>
          </li>
          <li>
            <a href='#skills' className={styles['nav-item']}>
              Skills
            </a>
          </li>
          <li>
            <a href='#exp' className={styles['nav-item']}>
              Experience
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
