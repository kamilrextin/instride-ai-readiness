import { useState } from 'react';
import { Assessment } from './components/Assessment';
import { Report } from './components/Report';
import { Landing } from './components/Landing';
import { Results } from './components/Results';
import { LeadCapture } from './components/LeadCapture';
import type { AssessmentAnswers, LeadData } from './types';

type View = 'landing' | 'assessment' | 'lead-capture' | 'results' | 'report';

function App() {
  const [view, setView] = useState<View>('landing');
  const [assessmentAnswers, setAssessmentAnswers] = useState<AssessmentAnswers | null>(null);
  const [leadData, setLeadData] = useState<LeadData | null>(null);

  const handleAssessmentComplete = (answers: AssessmentAnswers) => {
    setAssessmentAnswers(answers);
    setView('lead-capture');
  };

  const handleLeadSubmit = (data: LeadData) => {
    setLeadData(data);
    setView('results');
  };

  const handleReset = () => {
    setAssessmentAnswers(null);
    setLeadData(null);
    setView('landing');
  };

  return (
    <>
      {view === 'landing' && (
        <Landing
          onStartAssessment={() => setView('assessment')}
          onViewReport={() => setView('report')}
        />
      )}
      {view === 'assessment' && (
        <Assessment
          onComplete={handleAssessmentComplete}
          onBack={() => setView('landing')}
        />
      )}
      {view === 'lead-capture' && assessmentAnswers && (
        <LeadCapture
          answers={assessmentAnswers}
          onSubmit={handleLeadSubmit}
          onBack={() => setView('assessment')}
        />
      )}
      {view === 'results' && assessmentAnswers && leadData && (
        <Results
          answers={assessmentAnswers}
          leadData={leadData}
          onViewReport={() => setView('report')}
          onReset={handleReset}
        />
      )}
      {view === 'report' && (
        <Report
          onTakeAssessment={() => setView('assessment')}
          onBack={() => setView('landing')}
        />
      )}
    </>
  );
}

export default App;
