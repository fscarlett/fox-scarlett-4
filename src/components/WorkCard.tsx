import Image from 'next/image'
import Link from 'next/link'

import styles from '../styles/WorkCard.module.css'
import '../app/globals.css'

function WorkCard({ workItem }) {
  const imgHt = workItem?.imageHeight ? workItem.imageHeight : 340

  return (
    <div className={styles['work-card']}>
      <div className={styles['content-wrapper']}>
        <h3>{workItem.title}</h3>
        <p>{workItem.summary}</p>
        <p>Design by: {workItem.designer}</p>
        <p>{workItem.caseStudy}</p>
        <Link
          href={workItem?.liveLink}
          target='_blank'
          rel='noopener noreferrer'
        >
          {workItem?.liveLink ? 'Visit Live Site' : ''}
        </Link>
      </div>
      <div className='image-wrapper'>
        <Image
          src={workItem.image}
          alt={workItem.title}
          width={600}
          height={imgHt}
          // style={{ width: '100%', height: 'auto' }}
        />
      </div>
    </div>
  )
}

export default WorkCard
