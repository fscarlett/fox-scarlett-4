import Link from 'next/link'
import styles from '../styles/Navigation.module.css'

function Navigation() {
  return (
    <div className={styles['nav']}>
      <ul className={styles['nav-list']}>
        <li className={styles['nav-item']}>
          <Link href='#work'>Work</Link>
        </li>
        <li className={styles['nav-item']}>
          <Link href='#skills'>Skills</Link>
        </li>
        <li className={styles['nav-item']}>
          <Link href='#exp'>Experience</Link>
        </li>
      </ul>
    </div>
  )
}
export default Navigation
