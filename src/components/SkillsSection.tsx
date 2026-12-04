import clsx from 'clsx'
import styles from '../styles/SkillsSection.module.css'
import '../app/globals.css'
import SkillsCard from './SkillsCard'
import { foxSkills } from '../data/skills'

function SkillsSection() {
  return (
    <section className={clsx('section', styles['skills-section'])} id='skills'>
      <div className='container'>
        <h2>Skills</h2>
        <div className={styles['skills-cards']}>
          <ul>
            <li>
              <SkillsCard Skill={foxSkills['languages']} />
            </li>
            <li>
              <SkillsCard Skill={foxSkills['frameworks']} />
            </li>
            <li>
              <SkillsCard Skill={foxSkills['node']} />
            </li>
            <li>
              <SkillsCard Skill={foxSkills['devops']} />
            </li>
            <li>
              <SkillsCard Skill={foxSkills['concepts']} />
            </li>
            <li>
              <SkillsCard Skill={foxSkills['architecture']} />
            </li>
            <li>
              <SkillsCard Skill={foxSkills['hosting']} />
            </li>
            <li>
              <SkillsCard Skill={foxSkills['wordpress']} />
            </li>
            <li>
              <SkillsCard Skill={foxSkills['testing']} />
            </li>
            <li>
              <SkillsCard Skill={foxSkills['sdks']} />
            </li>
            <li>
              <SkillsCard Skill={foxSkills['ui_frameworks']} />
            </li>
            <li>
              <SkillsCard Skill={foxSkills['os']} />
            </li>
            <li>
              <SkillsCard Skill={foxSkills['editors']} />
            </li>
            <li>
              <SkillsCard Skill={foxSkills['collaboration']} />
            </li>
            <li>
              <SkillsCard Skill={foxSkills['extra']} />
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default SkillsSection
