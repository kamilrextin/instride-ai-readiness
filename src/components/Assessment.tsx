import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ArrowLeft, Users, Target, BookOpen, Heart, BarChart3, Building2 } from 'lucide-react';
import { Logo } from './Logo';
import type { AssessmentAnswers } from '../types';
import styles from './Assessment.module.css';

interface AssessmentProps {
  onComplete: (answers: AssessmentAnswers) => void;
  onBack: () => void;
}

interface Question {
  id: keyof AssessmentAnswers;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  options: { value: string; label: string; description?: string }[];
}

const questions: Question[] = [
  {
    id: 'leadershipAlignment',
    icon: <Users size={24} />,
    title: 'How aligned are your leaders on AI implementation?',
    subtitle: 'Consider alignment across senior leaders, managers, and technical teams.',
    options: [
      { value: 'high', label: 'Fully Aligned', description: 'Shared vision and clear ownership across all levels' },
      { value: 'partial', label: 'Partially Aligned', description: 'Some agreement, but gaps in execution or ownership' },
      { value: 'low', label: 'Not Aligned', description: 'Different priorities, unclear direction' },
    ],
  },
  {
    id: 'aiOwnership',
    icon: <Target size={24} />,
    title: 'Who leads your AI workforce strategy?',
    subtitle: 'Primary owner of AI training and workforce transformation.',
    options: [
      { value: 'chro', label: 'CHRO / HR Leadership', description: 'HR leads with cross-functional input' },
      { value: 'cio_cto', label: 'CIO / CTO', description: 'Technology leadership drives the agenda' },
      { value: 'task_force', label: 'Cross-functional Task Force', description: 'Shared ownership across functions' },
      { value: 'unclear', label: 'Unclear / No Clear Owner', description: 'No defined ownership' },
    ],
  },
  {
    id: 'trainingApproach',
    icon: <BookOpen size={24} />,
    title: 'How is AI training delivered?',
    subtitle: 'The primary approach for AI skill development.',
    options: [
      { value: 'trainer_led', label: 'Trainer-led / Facilitated', description: 'Guided cohorts with feedback and practice' },
      { value: 'self_directed', label: 'Self-directed', description: 'Online courses, videos, self-paced modules' },
      { value: 'none', label: 'No Formal Training', description: 'Ad-hoc or no structured AI training yet' },
    ],
  },
  {
    id: 'workforceSentiment',
    icon: <Heart size={24} />,
    title: 'How do employees feel about AI?',
    subtitle: 'Overall workforce sentiment toward AI adoption.',
    options: [
      { value: 'optimistic', label: 'Optimistic', description: 'See AI as opportunity for growth' },
      { value: 'neutral', label: 'Neutral / Mixed', description: 'Wait-and-see approach, some skepticism' },
      { value: 'anxious', label: 'Anxious', description: 'Concerned about job security and displacement' },
    ],
  },
  {
    id: 'roiTracking',
    icon: <BarChart3 size={24} />,
    title: 'Do you track ROI for AI upskilling?',
    subtitle: 'Measurement discipline for AI training investments.',
    options: [
      { value: 'yes', label: 'Yes, Defined Metrics', description: 'Clear KPIs tracked consistently' },
      { value: 'partial', label: 'Partial / Informal', description: 'Some tracking, not systematic' },
      { value: 'no', label: 'No ROI Tracking', description: 'No formal measurement in place' },
    ],
  },
  {
    id: 'industry',
    icon: <Building2 size={24} />,
    title: 'What industry are you in?',
    subtitle: 'For peer comparison benchmarks.',
    options: [
      { value: 'healthcare', label: 'Healthcare / Hospital Systems' },
      { value: 'financial_services', label: 'Financial Services / Insurance' },
      { value: 'manufacturing', label: 'Manufacturing' },
      { value: 'distribution', label: 'Distribution & Logistics' },
      { value: 'retail', label: 'Retail / Restaurants / QSR' },
      { value: 'technology', label: 'Technology' },
      { value: 'other', label: 'Other' },
    ],
  },
];

export function Assessment({ onComplete, onBack }: AssessmentProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<AssessmentAnswers>>({});
  const [direction, setDirection] = useState(1);

  const currentQuestion = questions[currentStep];
  const progress = ((currentStep + 1) / questions.length) * 100;

  const handleAnswer = (value: string) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: value,
    }));
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setDirection(1);
      setCurrentStep(prev => prev + 1);
    } else {
      onComplete(answers as AssessmentAnswers);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setDirection(-1);
      setCurrentStep(prev => prev - 1);
    } else {
      onBack();
    }
  };

  const currentAnswer = answers[currentQuestion.id];
  const canProceed = currentAnswer !== undefined;

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <Logo size="small" />
        <div className={styles.progress}>
          <div className={styles.progressBar}>
            <motion.div
              className={styles.progressFill}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            />
          </div>
          <span className={styles.progressText}>
            {currentStep + 1} of {questions.length}
          </span>
        </div>
      </header>

      <main className={styles.main}>
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentStep}
            custom={direction}
            initial={{ opacity: 0, x: direction * 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -50 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className={styles.question}
          >
            <div className={styles.questionIcon}>
              {currentQuestion.icon}
            </div>

            <h2 className={styles.questionTitle}>{currentQuestion.title}</h2>
            <p className={styles.questionSubtitle}>{currentQuestion.subtitle}</p>

            <div className={styles.options}>
              {currentQuestion.options.map(option => (
                <motion.button
                  key={option.value}
                  className={`${styles.option} ${currentAnswer === option.value ? styles.optionSelected : ''}`}
                  onClick={() => handleAnswer(option.value)}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  <div className={styles.optionRadio}>
                    {currentAnswer === option.value && (
                      <motion.div
                        className={styles.optionRadioFill}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.2 }}
                      />
                    )}
                  </div>
                  <div className={styles.optionContent}>
                    <div className={styles.optionLabel}>{option.label}</div>
                    {option.description && (
                      <div className={styles.optionDescription}>{option.description}</div>
                    )}
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className={styles.footer}>
        <button className={styles.backButton} onClick={handleBack}>
          <ArrowLeft size={20} />
          Back
        </button>

        <motion.button
          className={styles.nextButton}
          onClick={handleNext}
          disabled={!canProceed}
          whileHover={{ scale: canProceed ? 1.02 : 1 }}
          whileTap={{ scale: canProceed ? 0.98 : 1 }}
        >
          {currentStep === questions.length - 1 ? 'See Results' : 'Continue'}
          <ArrowRight size={20} />
        </motion.button>
      </footer>
    </div>
  );
}
