// import Image from 'next/image'
import Link from 'next/link'

import styles from '../styles/WorkCard.module.css'
import '../app/globals.css'

interface WorkItem {
  title?: string
  summary?: string
  designer?: string
  caseStudy?: string
  liveLink?: string
  image?: string
  imageHeight?: number
}

function WorkCard({ workItem }: { workItem: WorkItem }) {
  // const imgHt = workItem?.imageHeight ? workItem.imageHeight : 340
  const liveLinkUrl: URL = workItem?.liveLink
    ? new URL(workItem.liveLink)
    : new URL('about:blank')

  return (
    <div className={styles['work-card']}>
      <div className={styles['content-wrapper']}>
        <h3>{workItem.title}</h3>
        <p>{workItem.summary}</p>
        <p>Design by: {workItem.designer}</p>
        <p className={styles['case-study']}>{workItem.caseStudy}</p>
        <Link
          href={liveLinkUrl.toString()}
          target='_blank'
          rel='noopener noreferrer'
          className={styles['live-link']}
        >
          {workItem?.liveLink ? 'Visit Live Site' : ''}
        </Link>
      </div>
      {workItem?.liveLink ? (
        <Link
          href={liveLinkUrl.toString()}
          target='_blank'
          rel='noopener noreferrer'
          className={styles['live-link-image']}
        >
          <div
            className={styles['bg-image-wrapper-linked']}
            style={{ backgroundImage: `url(${workItem.image})` }}
          ></div>
        </Link>
      ) : (
        <div
          className={styles['bg-image-wrapper']}
          style={{ backgroundImage: `url(${workItem.image})` }}
        ></div>
      )}

      {/* <div className='image-wrapper'>
        <Image
          src={workItem.image}
          alt={workItem.title}
          width={600}
          height={imgHt}
        />
      </div> */}
    </div>
  )
}

export default WorkCard
