import type { AssessmentAnswers, AssessmentResult, ScoreBreakdown } from '../types';

export function calculateScore(answers: AssessmentAnswers): AssessmentResult {
  const breakdown: ScoreBreakdown[] = [];
  let totalScore = 0;

  // Leadership Alignment (0-2 points)
  // Report: High alignment = 60% effectiveness, Partial = 13%
  const alignmentScores: Record<string, number> = { high: 2, partial: 1, low: 0 };
  const alignmentScore = alignmentScores[answers.leadershipAlignment] ?? 0;
  totalScore += alignmentScore;
  breakdown.push({
    category: 'Leadership Alignment',
    score: alignmentScore,
    maxScore: 2,
    benchmark: answers.leadershipAlignment === 'high'
      ? 'Organizations with high alignment report 60% training effectiveness'
      : answers.leadershipAlignment === 'partial'
        ? 'Partial alignment correlates with only 13% training effectiveness'
        : 'Lack of alignment is cited as a barrier by 41% of organizations',
    status: alignmentScore === 2 ? 'strong' : alignmentScore === 1 ? 'moderate' : 'weak',
    insight: alignmentScore === 2
      ? 'Strong foundation for AI adoption'
      : 'Leadership alignment is a prerequisite for AI training success',
  });

  // AI Ownership (0-2 points)
  // Report: CHRO-led = 54% effective, CIO/CTO-led = 21%
  const ownershipScores: Record<string, number> = { chro: 2, task_force: 1.5, cio_cto: 1, unclear: 0 };
  const ownershipScore = ownershipScores[answers.aiOwnership] ?? 0;
  totalScore += ownershipScore;
  breakdown.push({
    category: 'Strategic Ownership',
    score: ownershipScore,
    maxScore: 2,
    benchmark: answers.aiOwnership === 'chro'
      ? 'CHRO-led implementations report 54% training effectiveness'
      : answers.aiOwnership === 'cio_cto'
        ? 'CIO/CTO-led programs report only 21% effectiveness'
        : 'Only 13% of organizations have CHRO as primary AI champion',
    status: ownershipScore >= 1.5 ? 'strong' : ownershipScore >= 1 ? 'moderate' : 'weak',
    insight: ownershipScore >= 1.5
      ? 'HR co-ownership strengthens workforce execution'
      : 'Consider positioning HR as co-owner of AI workforce strategy',
  });

  // Training Approach (0-2 points)
  // Report: Trainer-led = 40% effective, Self-directed = 13%
  const trainingScores: Record<string, number> = { trainer_led: 2, self_directed: 1, none: 0 };
  const trainingScore = trainingScores[answers.trainingApproach] ?? 0;
  totalScore += trainingScore;
  breakdown.push({
    category: 'Learning Design',
    score: trainingScore,
    maxScore: 2,
    benchmark: answers.trainingApproach === 'trainer_led'
      ? 'Trainer-led programs report 40% effectiveness vs 13% for self-directed'
      : answers.trainingApproach === 'self_directed'
        ? 'Self-directed AI literacy programs show only 13% effectiveness'
        : '30% of organizations cite lack of training capacity as a barrier',
    status: trainingScore === 2 ? 'strong' : trainingScore === 1 ? 'moderate' : 'weak',
    insight: trainingScore === 2
      ? 'Facilitated learning is proven to drive adoption'
      : 'Guided practice beats self-directed AI literacy',
  });

  // Workforce Sentiment (0-2 points)
  // Report: Optimistic = 50% effective, Anxious = 15%
  const sentimentScores: Record<string, number> = { optimistic: 2, neutral: 1, anxious: 0 };
  const sentimentScore = sentimentScores[answers.workforceSentiment] ?? 0;
  totalScore += sentimentScore;
  breakdown.push({
    category: 'Workforce Trust',
    score: sentimentScore,
    maxScore: 2,
    benchmark: answers.workforceSentiment === 'optimistic'
      ? 'Optimistic organizations report 50% training effectiveness'
      : answers.workforceSentiment === 'anxious'
        ? 'Anxious organizations report only 15% training effectiveness'
        : '75% of organizations cite job displacement as top workforce concern',
    status: sentimentScore === 2 ? 'strong' : sentimentScore === 1 ? 'moderate' : 'weak',
    insight: sentimentScore === 2
      ? 'Trust creates conditions for effective change'
      : 'Trust grows through visible investment in workforce growth',
  });

  // ROI Tracking (0-2 points)
  // Report: 58% cite ROI uncertainty, 33% track no metrics
  const roiScores: Record<string, number> = { yes: 2, partial: 1, no: 0 };
  const roiScore = roiScores[answers.roiTracking] ?? 0;
  totalScore += roiScore;
  breakdown.push({
    category: 'Measurement Discipline',
    score: roiScore,
    maxScore: 2,
    benchmark: answers.roiTracking === 'yes'
      ? 'You\'re ahead of 67% of organizations who lack formal ROI tracking'
      : answers.roiTracking === 'no'
        ? '33% of organizations track no ROI metrics for AI upskilling'
        : '58% of leaders cite ROI uncertainty as a top concern',
    status: roiScore === 2 ? 'strong' : roiScore === 1 ? 'moderate' : 'weak',
    insight: roiScore === 2
      ? 'Clear metrics enable continuous improvement'
      : 'Without measurement, it\'s difficult to justify continued investment',
  });

  // Calculate overall score (0-10 scale)
  const maxTotal = 10;
  const normalizedScore = Math.round((totalScore / maxTotal) * 10);

  // Determine score label
  let scoreLabel: string;
  if (normalizedScore >= 8) {
    scoreLabel = 'AI Ready';
  } else if (normalizedScore >= 6) {
    scoreLabel = 'Progressing';
  } else if (normalizedScore >= 4) {
    scoreLabel = 'Emerging';
  } else {
    scoreLabel = 'Foundation Needed';
  }

  // Generate recommendations based on weakest areas
  const recommendations: string[] = [];
  const sortedBreakdown = [...breakdown].sort((a, b) => a.score - b.score);

  for (const item of sortedBreakdown) {
    if (recommendations.length >= 3) break;

    if (item.status === 'weak' || item.status === 'moderate') {
      switch (item.category) {
        case 'Leadership Alignment':
          recommendations.push('Establish a shared AI workforce agenda tied to business outcomes before scaling training initiatives.');
          break;
        case 'Strategic Ownership':
          recommendations.push('Position HR as co-owner of AI workforce strategy with defined decision rights and accountability.');
          break;
        case 'Learning Design':
          recommendations.push('Shift from self-directed AI awareness to role-specific, trainer-led programs with guided practice.');
          break;
        case 'Workforce Trust':
          recommendations.push('Address workforce anxiety through transparent communication about role evolution and visible upskilling pathways.');
          break;
        case 'Measurement Discipline':
          recommendations.push('Define clear success metrics and accountability for AI training adoption and impact.');
          break;
      }
    }
  }

  // Add default recommendation if needed
  if (recommendations.length === 0) {
    recommendations.push('Continue building on your strong foundation with deeper role-based AI integration.');
  }

  // Industry comparison
  const industryBenchmarks: Record<string, string> = {
    healthcare: 'Healthcare organizations face unique challenges: 77% cite clinical skills gaps, and specialty healthcare reports only 15% training effectiveness.',
    financial_services: '67% of Financial Services organizations report low AI leadership preparedness. Customer-facing roles are heavily impacted.',
    manufacturing: 'Manufacturing shows mixed readiness. Focus on operational roles where AI impact is already visible.',
    distribution: '63% of Distribution & Logistics organizations report low preparedness. Frontline operations show urgent skill gaps.',
    retail: 'Retail and hospitality can use education as a competitive differentiator in tight labor markets.',
    technology: 'Technology organizations often lead in AI adoption but may overlook non-technical workforce needs.',
    other: 'Cross-industry data shows only 10% of organizations report high confidence in AI leadership readiness.',
  };

  return {
    overallScore: normalizedScore,
    scoreLabel,
    breakdown,
    recommendations,
    industryComparison: industryBenchmarks[answers.industry] || industryBenchmarks.other,
  };
}
