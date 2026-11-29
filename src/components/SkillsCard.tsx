import styles from '../styles/SkillsCard.module.css'

function SkillsCard({ Skill }) {
  return <div className={styles['skills_card']}>{Skill}</div>
}
export default SkillsCard
