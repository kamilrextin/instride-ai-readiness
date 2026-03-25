import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { FileText, Calendar, RefreshCw, CheckCircle, AlertTriangle, XCircle, TrendingUp } from 'lucide-react';
import { Logo } from './Logo';
import { calculateScore } from '../utils/scoring';
import type { AssessmentAnswers, LeadData, ScoreBreakdown } from '../types';
import styles from './Results.module.css';

interface ResultsProps {
  answers: AssessmentAnswers;
  leadData: LeadData;
  onViewReport: () => void;
  onReset: () => void;
}

function AnimatedScore({ value, delay = 0 }: { value: number; delay?: number }) {
  const [displayed, setDisplayed] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      const duration = 1500;
      const steps = 60;
      const increment = value / steps;
      let current = 0;

      const interval = setInterval(() => {
        current += increment;
        if (current >= value) {
          setDisplayed(value);
          clearInterval(interval);
        } else {
          setDisplayed(Math.round(current * 10) / 10);
        }
      }, duration / steps);

      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return <>{displayed.toFixed(0)}</>;
}

function StatusIcon({ status }: { status: ScoreBreakdown['status'] }) {
  switch (status) {
    case 'strong':
      return <CheckCircle size={20} className={styles.iconStrong} />;
    case 'moderate':
      return <AlertTriangle size={20} className={styles.iconModerate} />;
    case 'weak':
      return <XCircle size={20} className={styles.iconWeak} />;
  }
}

export function Results({ answers, leadData, onViewReport, onReset }: ResultsProps) {
  const result = calculateScore(answers);

  const getScoreColor = (score: number) => {
    if (score >= 8) return 'var(--success)';
    if (score >= 5) return 'var(--warning)';
    return 'var(--accent)';
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <Logo size="small" />
        <button className={styles.resetButton} onClick={onReset}>
          <RefreshCw size={16} />
          Start Over
        </button>
      </header>

      <main className={styles.main}>
        {/* Hero Score */}
        <motion.section
          className={styles.heroSection}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className={styles.heroLabel}>AI Readiness Score for {leadData.company}</p>
          <div className={styles.scoreDisplay}>
            <div
              className={styles.scoreCircle}
              style={{ '--score-color': getScoreColor(result.overallScore) } as React.CSSProperties}
            >
              <span className={styles.scoreValue}>
                <AnimatedScore value={result.overallScore} />
              </span>
              <span className={styles.scoreMax}>/10</span>
            </div>
            <div className={styles.scoreLabel}>{result.scoreLabel}</div>
          </div>
        </motion.section>

        {/* Breakdown */}
        <motion.section
          className={styles.breakdownSection}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <h2 className={styles.sectionTitle}>Score Breakdown</h2>
          <div className={styles.breakdown}>
            {result.breakdown.map((item, index) => (
              <motion.div
                key={item.category}
                className={styles.breakdownItem}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
              >
                <div className={styles.breakdownHeader}>
                  <StatusIcon status={item.status} />
                  <span className={styles.breakdownCategory}>{item.category}</span>
                  <span className={styles.breakdownScore}>
                    {item.score}/{item.maxScore}
                  </span>
                </div>
                <div className={styles.breakdownBar}>
                  <motion.div
                    className={styles.breakdownFill}
                    initial={{ width: 0 }}
                    animate={{ width: `${(item.score / item.maxScore) * 100}%` }}
                    transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                    style={{
                      background: item.status === 'strong' ? 'var(--success)' :
                        item.status === 'moderate' ? 'var(--warning)' : 'var(--accent)'
                    }}
                  />
                </div>
                <p className={styles.breakdownBenchmark}>{item.benchmark}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Industry Context */}
        <motion.section
          className={styles.industrySection}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2 className={styles.sectionTitle}>Industry Context</h2>
          <div className={styles.industryCard}>
            <TrendingUp size={24} />
            <p>{result.industryComparison}</p>
          </div>
        </motion.section>

        {/* Recommendations */}
        <motion.section
          className={styles.recommendationsSection}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <h2 className={styles.sectionTitle}>Recommendations</h2>
          <div className={styles.recommendations}>
            {result.recommendations.map((rec, index) => (
              <div key={index} className={styles.recommendation}>
                <div className={styles.recommendationNumber}>{index + 1}</div>
                <p>{rec}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* CTAs */}
        <motion.section
          className={styles.ctaSection}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className={styles.ctaCard}>
            <h2 className={styles.ctaTitle}>Want to dig deeper?</h2>
            <p className={styles.ctaDescription}>
              Explore the full research findings with interactive data visualizations.
            </p>
            <div className={styles.ctaButtons}>
              <motion.button
                className={styles.ctaPrimary}
                onClick={onViewReport}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <FileText size={18} />
                View Full Report
              </motion.button>
              <motion.a
                href="https://www.instride.com/contact"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.ctaSecondary}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Calendar size={18} />
                Talk to an Expert
              </motion.a>
            </div>
          </div>
        </motion.section>
      </main>

      <footer className={styles.footer}>
        <p>Powered by InStride • Based on research of 100 enterprise organizations</p>
      </footer>
    </div>
  );
}
