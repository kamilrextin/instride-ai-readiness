import { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'motion/react';
import { ArrowLeft, ArrowRight, ChevronDown, Download } from 'lucide-react';
import { Logo } from './Logo';
import styles from './Report.module.css';

interface ReportProps {
  onTakeAssessment: () => void;
  onBack: () => void;
}

function Section({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.section
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.section>
  );
}

function AnimatedBar({ value, max, color, delay = 0 }: { value: number; max: number; color: string; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className={styles.bar}>
      <motion.div
        className={styles.barFill}
        style={{ background: color }}
        initial={{ width: 0 }}
        animate={isInView ? { width: `${(value / max) * 100}%` } : {}}
        transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  );
}

function StatCard({ value, label, color = 'var(--accent)' }: { value: string; label: string; color?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      className={styles.statCard}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6 }}
    >
      <div className={styles.statValue} style={{ color }}>{value}</div>
      <div className={styles.statLabel}>{label}</div>
    </motion.div>
  );
}

export function Report({ onTakeAssessment, onBack }: ReportProps) {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <button className={styles.backButton} onClick={onBack}>
          <ArrowLeft size={18} />
          Back
        </button>
        <Logo size="small" />
        <div className={styles.headerActions}>
          <motion.a
            href="https://get.instride.com/The-AI-readiness-illusion"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.downloadButton}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Download size={16} />
            Get Full Report
          </motion.a>
          <motion.button
            className={styles.assessmentButton}
            onClick={onTakeAssessment}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Take Assessment
            <ArrowRight size={16} />
          </motion.button>
        </div>
      </header>

      {/* Hero */}
      <motion.section
        ref={heroRef}
        className={styles.hero}
        style={{ opacity: heroOpacity, scale: heroScale }}
      >
        <div className={styles.heroContent}>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <p className={styles.heroBadge}>Research Report</p>
            <h1 className={styles.heroTitle}>
              The AI Readiness<br />
              <span className={styles.heroAccent}>Illusion</span>
            </h1>
            <p className={styles.heroSubtitle}>
              How leaders, learning, and trust turn AI spend into lasting impact
            </p>
          </motion.div>
          <motion.div
            className={styles.scrollIndicator}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            <span>Scroll to explore</span>
            <ChevronDown size={20} />
          </motion.div>
        </div>
      </motion.section>

      {/* Introduction */}
      <Section className={styles.introSection}>
        <div className={styles.introContent}>
          <p className={styles.introLead}>
            Organizations are making serious investments in AI, with new tools and new expectations
            for how work gets done. But <strong>investment is not the same as adoption and impact</strong>.
          </p>
          <p className={styles.introText}>
            The illusion is believing tools change behavior on their own. We surveyed 100 enterprise
            leaders to understand what distinguishes real AI impact from the illusion of progress.
          </p>
        </div>
      </Section>

      {/* Key Finding 1: Preparedness */}
      <Section className={styles.findingSection}>
        <div className={styles.findingGrid}>
          <div className={styles.findingText}>
            <p className={styles.partLabel}>Part One</p>
            <h2 className={styles.findingTitle}>The Current State of AI Workforce Readiness</h2>
            <p className={styles.findingBody}>
              Enterprise confidence in AI readiness is best described as <strong>cautiously optimistic</strong>.
              On average, 56% of organizations fall into a "moderate preparedness" range, yet 34%
              rate preparedness as low, and only 10% report high confidence.
            </p>
            <p className={styles.findingBody}>
              This is not a strong foundation. It is a <em>fragile middle</em>.
            </p>
          </div>
          <div className={styles.findingViz}>
            <h3 className={styles.vizTitle}>Leadership Preparedness Distribution</h3>
            <div className={styles.prepChart}>
              <div className={styles.prepBar}>
                <AnimatedBar value={34} max={100} color="var(--accent)" delay={0} />
                <span className={styles.prepLabel}>Low (1-4)</span>
                <span className={styles.prepValue}>34%</span>
              </div>
              <div className={styles.prepBar}>
                <AnimatedBar value={56} max={100} color="var(--accent-blue)" delay={0.1} />
                <span className={styles.prepLabel}>Medium (5-7)</span>
                <span className={styles.prepValue}>56%</span>
              </div>
              <div className={styles.prepBar}>
                <AnimatedBar value={10} max={100} color="var(--success)" delay={0.2} />
                <span className={styles.prepLabel}>High (8-10)</span>
                <span className={styles.prepValue}>10%</span>
              </div>
            </div>
            <p className={styles.vizCaption}>Average score: 5.3 / 10</p>
          </div>
        </div>
      </Section>

      {/* Sentiment Impact */}
      <Section className={styles.contrastSection}>
        <h2 className={styles.contrastTitle}>Workforce sentiment is closely linked to training effectiveness</h2>
        <div className={styles.contrastCards}>
          <div className={styles.contrastCard}>
            <div className={styles.contrastValue} style={{ color: 'var(--success)' }}>50%</div>
            <div className={styles.contrastLabel}>effective</div>
            <div className={styles.contrastContext}>Optimistic organizations</div>
          </div>
          <div className={styles.contrastDivider}>vs</div>
          <div className={styles.contrastCard}>
            <div className={styles.contrastValue} style={{ color: 'var(--accent)' }}>15%</div>
            <div className={styles.contrastLabel}>effective</div>
            <div className={styles.contrastContext}>Anxious organizations</div>
          </div>
        </div>
        <p className={styles.contrastNote}>
          75% of respondents cite job displacement as the dominant workforce concern.
        </p>
      </Section>

      {/* Key Finding 2: Where it breaks down */}
      <Section className={styles.findingSection}>
        <div className={styles.findingGrid}>
          <div className={styles.findingText}>
            <p className={styles.partLabel}>Part Two</p>
            <h2 className={styles.findingTitle}>Where AI Execution Breaks Down</h2>
            <p className={styles.findingBody}>
              Most organizations do not stall because of technology limitations. They stall because
              <strong> leadership goals do not translate into execution</strong>.
            </p>
            <p className={styles.findingBody}>
              Organizations that cite a leadership barrier report just <strong>8% training effectiveness</strong>,
              compared to 43% among those that do not.
            </p>
          </div>
          <div className={styles.findingViz}>
            <h3 className={styles.vizTitle}>Reported Barriers to AI Workforce Impact</h3>
            <div className={styles.barrierChart}>
              <div className={styles.barrierItem}>
                <span className={styles.barrierLabel}>Budget constraints</span>
                <AnimatedBar value={48} max={60} color="var(--text-secondary)" delay={0} />
                <span className={styles.barrierValue}>48%</span>
              </div>
              <div className={styles.barrierItem}>
                <span className={styles.barrierLabel}>Low adoption/readiness</span>
                <AnimatedBar value={46} max={60} color="var(--text-secondary)" delay={0.1} />
                <span className={styles.barrierValue}>46%</span>
              </div>
              <div className={styles.barrierItem}>
                <span className={styles.barrierLabel}>Leadership alignment</span>
                <AnimatedBar value={41} max={60} color="var(--accent)" delay={0.2} />
                <span className={styles.barrierValue}>41%</span>
              </div>
              <div className={styles.barrierItem}>
                <span className={styles.barrierLabel}>Data privacy/security</span>
                <AnimatedBar value={32} max={60} color="var(--text-secondary)" delay={0.3} />
                <span className={styles.barrierValue}>32%</span>
              </div>
              <div className={styles.barrierItem}>
                <span className={styles.barrierLabel}>Lack of training capacity</span>
                <AnimatedBar value={30} max={60} color="var(--text-secondary)" delay={0.4} />
                <span className={styles.barrierValue}>30%</span>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ROI Measurement Gap */}
      <Section className={styles.statSection}>
        <h2 className={styles.statSectionTitle}>Concern about ROI outpaces measurement discipline</h2>
        <div className={styles.statGrid}>
          <StatCard value="58%" label="cite ROI uncertainty as a top concern" color="var(--warning)" />
          <StatCard value="33%" label="track no ROI metrics for AI upskilling" color="var(--accent)" />
        </div>
      </Section>

      {/* Key Finding 3: Four Factors */}
      <Section className={styles.factorsSection}>
        <p className={styles.partLabel}>Part Three</p>
        <h2 className={styles.factorsTitle}>A Readiness Reality Check</h2>
        <p className={styles.factorsSubtitle}>Four factors separate effective AI training from stalled adoption</p>

        <div className={styles.factorsGrid}>
          <div className={styles.factor}>
            <div className={styles.factorNumber}>1</div>
            <h3 className={styles.factorTitle}>Alignment is a prerequisite</h3>
            <p className={styles.factorStat}>
              <strong>60%</strong> effective with high alignment
              <br />
              <span className={styles.factorVs}>vs</span> <strong>13%</strong> with partial
            </p>
          </div>
          <div className={styles.factor}>
            <div className={styles.factorNumber}>2</div>
            <h3 className={styles.factorTitle}>HR must co-own strategy</h3>
            <p className={styles.factorStat}>
              <strong>54%</strong> effective when CHRO-led
              <br />
              <span className={styles.factorVs}>vs</span> <strong>21%</strong> when CIO/CTO-led
            </p>
          </div>
          <div className={styles.factor}>
            <div className={styles.factorNumber}>3</div>
            <h3 className={styles.factorTitle}>Learning tied to work works</h3>
            <p className={styles.factorStat}>
              <strong>40%</strong> effective with trainer-led
              <br />
              <span className={styles.factorVs}>vs</span> <strong>13%</strong> self-directed
            </p>
          </div>
          <div className={styles.factor}>
            <div className={styles.factorNumber}>4</div>
            <h3 className={styles.factorTitle}>Trust amplifies effectiveness</h3>
            <p className={styles.factorStat}>
              <strong>50%</strong> effective with optimism
              <br />
              <span className={styles.factorVs}>vs</span> <strong>15%</strong> with anxiety
            </p>
          </div>
        </div>
      </Section>

      {/* Industry Spotlight */}
      <Section className={styles.industrySection}>
        <h2 className={styles.industrySectionTitle}>Industry Variation</h2>
        <div className={styles.industryGrid}>
          <div className={styles.industryCard}>
            <div className={styles.industryName}>Distribution & Logistics</div>
            <div className={styles.industryValue}>63%</div>
            <div className={styles.industryLabel}>report low preparedness</div>
          </div>
          <div className={styles.industryCard}>
            <div className={styles.industryName}>Financial Services</div>
            <div className={styles.industryValue}>67%</div>
            <div className={styles.industryLabel}>report low preparedness</div>
          </div>
          <div className={styles.industryCard}>
            <div className={styles.industryName}>Specialty Healthcare</div>
            <div className={styles.industryValue}>77%</div>
            <div className={styles.industryLabel}>cite clinical skills gaps</div>
          </div>
        </div>
      </Section>

      {/* Download CTA */}
      <Section className={styles.downloadSection}>
        <div className={styles.downloadContent}>
          <h2 className={styles.downloadTitle}>Get the Full Report</h2>
          <p className={styles.downloadSubtitle}>
            Download the complete AI Readiness Illusion report with detailed findings,
            industry breakdowns, and actionable guidance for HR and L&D leaders.
          </p>
          <motion.a
            href="https://get.instride.com/The-AI-readiness-illusion"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.downloadCta}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Download size={20} />
            Download Full Report (PDF)
          </motion.a>
        </div>
      </Section>

      {/* Assessment CTA */}
      <Section className={styles.ctaSection}>
        <div className={styles.ctaContent}>
          <h2 className={styles.ctaTitle}>How does your organization compare?</h2>
          <p className={styles.ctaSubtitle}>
            Take the AI Readiness Assessment to score against these benchmarks
            and get personalized recommendations.
          </p>
          <motion.button
            className={styles.ctaButton}
            onClick={onTakeAssessment}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Take the Assessment
            <ArrowRight size={20} />
          </motion.button>
          <p className={styles.ctaMeta}>6 questions • 2 minutes • Free</p>
        </div>
      </Section>

      <footer className={styles.footer}>
        <Logo />
        <p className={styles.footerText}>
          Based on original research conducted late 2025 of 100 enterprise organizations
          with 3,000+ employees across multiple industries.
        </p>
        <div className={styles.footerLinks}>
          <a href="https://www.instride.com" target="_blank" rel="noopener noreferrer">instride.com</a>
          <span>•</span>
          <a href="https://www.instride.com/contact" target="_blank" rel="noopener noreferrer">Contact</a>
        </div>
      </footer>
    </div>
  );
}
