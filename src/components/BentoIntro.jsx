import { ArrowUpRight, BrainCircuit, Code2, Cpu, Glasses } from 'lucide-react'
import { profile } from '../data/site'
import { useTheme } from './ThemeProvider'
import Reveal from './Reveal'
import SectionStickman from './SectionStickman'
import PortraitShowcase from './PortraitShowcase'

const pillars = [
  {
    icon: BrainCircuit,
    title: 'AI, Vision & Medical ML',
    text: 'CNN/HOG Sign Language Recognition (~94–96%), ICRET ’26 Diabetic Retinopathy Deep Kernel Learning, and multimodal deepfake studies.'
  },
  {
    icon: Cpu,
    title: 'Radar & Systems Engineering',
    text: 'Radar Application intern at LRDE · DRDO, Windows Event Viewer auto-remediation with Unisys, and DietingDisk storage auditing.'
  },
  {
    icon: Code2,
    title: 'Full-Stack, 3D & Blockchain',
    text: 'Solidity + 16-page Grass-Roots marketplace, FastAPI + Flutter MusicLens (40+ audio features), Neruvo 3D, and StudyFlow.'
  },
  {
    icon: Glasses,
    title: 'AR/VR Hub President & Campus',
    text: 'Leading ARVR HUB BMSIT (Anveshana showcase, VR mentoring), CySecK Workshop Student Head, and 3rd Place in InCSEption & EmpireX.'
  }
]

const facts = [
  'B.E. CSE · BMSIT&M',
  'LRDE · DRDO Intern',
  'ARVR HUB President',
  'CySecK Student Head'
]

const PILLAR_SLOTS = {
  winter: { 0: 'meditator', 2: 'yoyo' },
  spring: { 1: 'curious', 3: 'yoyo' },
  summer: { 0: 'yoyo', 3: 'curious' },
  autumn: { 1: 'curious', 2: 'meditator' }
}

export default function BentoIntro() {
  const { season } = useTheme()
  const activePillarStickmen = PILLAR_SLOTS[season] || PILLAR_SLOTS.autumn

  return (
    <section className="section" id="about">
      <Reveal className="section-heading">
        <div>
          <span className="eyebrow">01 / About Me</span>
          <h2>
            Curious engineer.
            <br />
            <em>Builder across domains.</em>
          </h2>
        </div>
        <p>{profile.intro}</p>
      </Reveal>

      <div className="about-spotlight">
        <Reveal className="about-lead-card">
          <SectionStickman variant="laptop" className="stickman-about-ledge" width={48} height={48} />
          <div>
            <span className="eyebrow">From Research to Shipping</span>
            <h3>
              Where theory meets
              <br />
              tangible software.
            </h3>
            <p>
              Pursuing Computer Science &amp; Engineering at B.M.S. Institute of Technology and
              Management (alumnus of St. Mary&apos;s International School, Chikmagaluru). As
              Radar Application Intern at LRDE · DRDO, Unisys student researcher, and President of
              ARVR HUB BMSIT, I build across AI, computer vision, systems, and full-stack software.
            </p>

            <div className="about-fact-row">
              {facts.map(f => (
                <span key={f} className="about-fact-pill">
                  {f}
                </span>
              ))}
            </div>
          </div>

          <div className="about-lead-links">
            <a href="#experience" className="text-link">
              Journey &amp; experience <ArrowUpRight size={16} />
            </a>
            <a href="#certifications" className="text-link">
              14 verified credentials <ArrowUpRight size={16} />
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="about-portrait-col">
          <PortraitShowcase />
        </Reveal>
      </div>

      <div className="pillar-grid-4">
        {pillars.map((p, i) => (
          <Reveal
            key={p.title}
            delay={i * 0.06}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            className="pillar-card"
          >
            {activePillarStickmen[i] && (
              <SectionStickman
                variant={activePillarStickmen[i]}
                className={i % 2 === 0 ? 'stickman-pillar-corner' : 'stickman-pillar-yoyo'}
                width={40}
                height={48}
              />
            )}
            <p.icon size={22} />
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
