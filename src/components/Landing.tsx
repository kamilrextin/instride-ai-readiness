import { motion } from 'motion/react';
import { ArrowRight, FileText, ClipboardCheck } from 'lucide-react';
import { Logo } from './Logo';
import styles from './Landing.module.css';

interface LandingProps {
  onStartAssessment: () => void;
  onViewReport: () => void;
}

export function Landing({ onStartAssessment, onViewReport }: LandingProps) {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <Logo />
      </header>

      <main className={styles.main}>
        <motion.div
          className={styles.hero}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className={styles.badge}>
            <span className={styles.badgeDot} />
            New Research
          </div>

          <h1 className={styles.title}>
            The AI Readiness
            <br />
            <span className={styles.titleAccent}>Illusion</span>
          </h1>

          <p className={styles.subtitle}>
            How leaders, learning, and trust turn AI spend into lasting impact.
            <br />
            Based on a survey of 100 enterprise organizations.
          </p>
        </motion.div>

        <motion.div
          className={styles.cards}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.button
            className={styles.cardPrimary}
            onClick={onStartAssessment}
            whileHover={{ scale: 1.02, y: -4 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className={styles.cardIcon}>
              <ClipboardCheck size={28} />
            </div>
            <h2 className={styles.cardTitle}>Take the Assessment</h2>
            <p className={styles.cardDescription}>
              Score your organization's AI readiness against industry benchmarks.
              Get personalized recommendations.
            </p>
            <div className={styles.cardCta}>
              Start Assessment
              <ArrowRight size={18} />
            </div>
            <span className={styles.cardMeta}>5 questions • 2 min</span>
          </motion.button>

          <motion.button
            className={styles.cardSecondary}
            onClick={onViewReport}
            whileHover={{ scale: 1.02, y: -4 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className={styles.cardIcon}>
              <FileText size={28} />
            </div>
            <h2 className={styles.cardTitle}>Explore the Research</h2>
            <p className={styles.cardDescription}>
              See the full findings from our AI workforce readiness study.
              Interactive data visualizations.
            </p>
            <div className={styles.cardCta}>
              View Report
              <ArrowRight size={18} />
            </div>
            <span className={styles.cardMeta}>Interactive report</span>
          </motion.button>
        </motion.div>

        <motion.div
          className={styles.stats}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className={styles.stat}>
            <div className={styles.statValue}>56%</div>
            <div className={styles.statLabel}>report only moderate<br />AI preparedness</div>
          </div>
          <div className={styles.stat}>
            <div className={styles.statValue}>75%</div>
            <div className={styles.statLabel}>cite job displacement<br />as top concern</div>
          </div>
          <div className={styles.stat}>
            <div className={styles.statValue}>33%</div>
            <div className={styles.statLabel}>track no ROI metrics<br />for AI upskilling</div>
          </div>
          <div className={styles.stat}>
            <div className={styles.statValue}>5x</div>
            <div className={styles.statLabel}>more effective when<br />leaders are aligned</div>
          </div>
        </motion.div>
      </main>

      <footer className={styles.footer}>
        <p>Based on original research conducted late 2025</p>
      </footer>
    </div>
  );
}
