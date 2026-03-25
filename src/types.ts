export interface AssessmentAnswers {
  leadershipAlignment: 'high' | 'partial' | 'low';
  aiOwnership: 'chro' | 'cio_cto' | 'task_force' | 'unclear';
  trainingApproach: 'trainer_led' | 'self_directed' | 'none';
  workforceSentiment: 'optimistic' | 'neutral' | 'anxious';
  roiTracking: 'yes' | 'partial' | 'no';
  industry: string;
}

export interface LeadData {
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  title: string;
  phone?: string;
}

export interface ScoreBreakdown {
  category: string;
  score: number;
  maxScore: number;
  benchmark: string;
  status: 'strong' | 'moderate' | 'weak';
  insight: string;
}

export interface AssessmentResult {
  overallScore: number;
  scoreLabel: string;
  breakdown: ScoreBreakdown[];
  recommendations: string[];
  industryComparison: string;
}
