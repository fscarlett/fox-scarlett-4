import type { ReactNode } from 'react'
import styles from '../styles/SkillsCard.module.css'

function SkillsCard({ Skill }: { Skill: ReactNode }) {
  return <div className={styles['skills_card']}>{Skill}</div>
}
export default SkillsCard
