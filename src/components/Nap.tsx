import React from 'react'
import Link from 'next/link'
import styles from '../styles/Nap.module.css'

function Nap() {
  return (
    <div className={styles.nap}>
      <Link href='mailto:fox@foxscarlett.com' className={styles.intro_email}>
        fox@foxscarlett.com
      </Link>
      <Link href='tel:323.633.8229' className={styles.intro_email}>
        323.633.8229
      </Link>
      <p className={styles.socials}>
        <Link
          href='https://github.com/fscarlett'
          target='_blank'
          rel='noreferrer'
          className={styles.social_link}
        >
          <span className='fa fa-github'>github</span>
        </Link>

        <Link
          href='https://www.instagram.com/foxontheone/'
          target='_blank'
          rel='noreferrer'
          className={styles.social_link}
        >
          <span className='fa fa-instagram'>insta</span>
        </Link>

        <Link
          href='https://www.linkedin.com/in/fox-scarlett-7046132a/'
          target='_blank'
          rel='noreferrer'
          className={styles.social_link}
        >
          <span className='fa fa-linkedin'>linkedin</span>
        </Link>
      </p>
    </div>
  )
}

export default Nap
