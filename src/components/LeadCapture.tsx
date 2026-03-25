import { useState } from 'react';
import { motion } from 'motion/react';
import { Lock, ArrowRight, ArrowLeft, CheckCircle } from 'lucide-react';
import { Logo } from './Logo';
import { calculateScore } from '../utils/scoring';
import type { AssessmentAnswers, LeadData } from '../types';
import styles from './LeadCapture.module.css';

interface LeadCaptureProps {
  answers: AssessmentAnswers;
  onSubmit: (data: LeadData) => void;
  onBack: () => void;
}

export function LeadCapture({ answers, onSubmit, onBack }: LeadCaptureProps) {
  const [formData, setFormData] = useState<LeadData>({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    title: '',
    phone: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof LeadData, string>>>({});

  const score = calculateScore(answers);

  const handleChange = (field: keyof LeadData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof LeadData, string>> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.company.trim()) {
      newErrors.company = 'Company is required';
    }
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <Logo size="small" />
        <button className={styles.backLink} onClick={onBack}>
          <ArrowLeft size={18} />
          Back to Assessment
        </button>
      </header>

      <main className={styles.main}>
        <div className={styles.content}>
          <motion.div
            className={styles.preview}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className={styles.previewBadge}>
              <Lock size={14} />
              Your AI Readiness Score
            </div>

            <div className={styles.scorePreview}>
              <div className={styles.scoreCircle}>
                <span className={styles.blur}>{score.overallScore}</span>
                <span className={styles.scoreMax}>/10</span>
              </div>
              <div className={styles.scoreLabel}>
                <span className={styles.blur}>{score.scoreLabel}</span>
              </div>
            </div>

            <div className={styles.previewMetrics}>
              <div className={styles.previewMetric}>
                <CheckCircle size={16} />
                Peer benchmarks
              </div>
              <div className={styles.previewMetric}>
                <CheckCircle size={16} />
                Gap analysis
              </div>
              <div className={styles.previewMetric}>
                <CheckCircle size={16} />
                Recommendations
              </div>
            </div>

            <p className={styles.previewNote}>
              Complete the form to unlock your full AI readiness report.
            </p>
          </motion.div>

          <motion.form
            className={styles.form}
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className={styles.formTitle}>Unlock Your Full Report</h2>
            <p className={styles.formSubtitle}>
              Get your personalized AI readiness analysis with benchmarks and recommendations.
            </p>

            <div className={styles.formGrid}>
              <div className={styles.field}>
                <label className={styles.label}>First Name *</label>
                <input
                  type="text"
                  className={`${styles.input} ${errors.firstName ? styles.inputError : ''}`}
                  value={formData.firstName}
                  onChange={e => handleChange('firstName', e.target.value)}
                  placeholder="Jane"
                />
                {errors.firstName && <span className={styles.error}>{errors.firstName}</span>}
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Last Name *</label>
                <input
                  type="text"
                  className={`${styles.input} ${errors.lastName ? styles.inputError : ''}`}
                  value={formData.lastName}
                  onChange={e => handleChange('lastName', e.target.value)}
                  placeholder="Smith"
                />
                {errors.lastName && <span className={styles.error}>{errors.lastName}</span>}
              </div>
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Work Email *</label>
              <input
                type="email"
                className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                value={formData.email}
                onChange={e => handleChange('email', e.target.value)}
                placeholder="jane.smith@company.com"
              />
              {errors.email && <span className={styles.error}>{errors.email}</span>}
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Company *</label>
              <input
                type="text"
                className={`${styles.input} ${errors.company ? styles.inputError : ''}`}
                value={formData.company}
                onChange={e => handleChange('company', e.target.value)}
                placeholder="Acme Corporation"
              />
              {errors.company && <span className={styles.error}>{errors.company}</span>}
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Job Title *</label>
              <input
                type="text"
                className={`${styles.input} ${errors.title ? styles.inputError : ''}`}
                value={formData.title}
                onChange={e => handleChange('title', e.target.value)}
                placeholder="VP of Human Resources"
              />
              {errors.title && <span className={styles.error}>{errors.title}</span>}
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Phone (Optional)</label>
              <input
                type="tel"
                className={styles.input}
                value={formData.phone}
                onChange={e => handleChange('phone', e.target.value)}
                placeholder="+1 (555) 000-0000"
              />
            </div>

            <motion.button
              type="submit"
              className={styles.submitButton}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              View My Results
              <ArrowRight size={20} />
            </motion.button>

            <p className={styles.privacy}>
              By submitting, you agree to receive communications from InStride.
              We respect your privacy.
            </p>
          </motion.form>
        </div>
      </main>
    </div>
  );
}
