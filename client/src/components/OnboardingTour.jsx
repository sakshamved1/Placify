import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Briefcase, Check, Compass, FileText, Sparkles, Users, X } from 'lucide-react';

const tourContent = {
  student: {
    title: 'Your placement journey, made clearer',
    intro: 'A quick tour of the tools that help you prepare, find roles, and stay on track.',
    steps: [
      {
        icon: Compass,
        title: 'Start with your profile',
        description: 'Complete your profile details to help recruiters understand your strengths and eligibility.',
        location: 'Dashboard',
      },
      {
        icon: FileText,
        title: 'Make your resume stand out',
        description: 'Upload your resume and review its ATS feedback before applying.',
        location: 'Resume ATS',
      },
      {
        icon: Briefcase,
        title: 'Find roles and track progress',
        description: 'Explore open jobs, apply to the ones that fit, and follow each application through its stages.',
        location: 'Jobs / Track Applications',
      },
      {
        icon: Sparkles,
        title: "Get ready for what's next",
        description: 'Use the career roadmap and interview prep tools to plan your next steps with confidence.',
        location: 'Dashboard tools',
      },
    ],
  },
  recruiter: {
    title: 'Welcome to your hiring workspace',
    intro: "Here's how to publish opportunities and move candidates through your hiring pipeline.",
    steps: [
      {
        icon: Compass,
        title: 'Get the hiring overview',
        description: 'Your dashboard summarizes active openings, applicants, shortlisted candidates, and hires.',
        location: 'Dashboard',
      },
      {
        icon: Briefcase,
        title: 'Publish an opportunity',
        description: 'Create a job opening with the role details, requirements, location, and compensation.',
        location: 'Post Job',
      },
      {
        icon: Users,
        title: 'Review your applicants',
        description: 'Search your applicant inbox, review candidate details, and update their hiring status.',
        location: 'Applicants Inbox',
      },
      {
        icon: FileText,
        title: 'Manage your job postings',
        description: 'Switch to your postings list to review the openings you have published.',
        location: 'My Job Postings',
      },
    ],
  },
  admin: {
    title: 'Your placement overview starts here',
    intro: 'A quick guide to the system-wide metrics and directories available to administrators.',
    steps: [
      {
        icon: Compass,
        title: 'Monitor key metrics',
        description: 'See student and recruiter totals, active openings, placements, and the overall placement rate.',
        location: 'Dashboard',
      },
      {
        icon: Briefcase,
        title: 'Review placement trends',
        description: 'Compare department placement activity and explore the offer package distribution.',
        location: 'Dashboard analytics',
      },
      {
        icon: Users,
        title: 'Browse the user directory',
        description: 'Review registered accounts and their roles in the directory near the bottom of the dashboard.',
        location: 'Registered User Directory',
      },
      {
        icon: FileText,
        title: 'Open hiring analytics',
        description: 'Use the Hiring Analytics link in the navigation for a job-focused view.',
        location: 'Hiring Analytics',
      },
    ],
  },
};

const OnboardingTour = ({ role, onClose }) => {
  const [stepIndex, setStepIndex] = useState(0);
  const dialogRef = useRef(null);
  const content = tourContent[role];
  const step = content.steps[stepIndex];
  const StepIcon = step.icon;

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const getButtons = () => [...(dialogRef.current?.querySelectorAll('button:not([disabled])') || [])];
    getButtons()[0]?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        setStepIndex((current) => Math.min(current + 1, content.steps.length - 1));
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setStepIndex((current) => Math.max(current - 1, 0));
      }
      if (event.key === 'Tab') {
        const buttons = getButtons();
        if (!buttons.length) return;
        const firstButton = buttons[0];
        const lastButton = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === firstButton) {
          event.preventDefault();
          lastButton.focus();
        } else if (!event.shiftKey && document.activeElement === lastButton) {
          event.preventDefault();
          firstButton.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [content.steps.length, onClose]);

  return (
    <div className="onboarding-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section
        ref={dialogRef}
        className="onboarding-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="onboarding-title"
        aria-describedby="onboarding-description"
      >
        <button
          type="button"
          className="onboarding-close"
          onClick={onClose}
          aria-label="Close walkthrough"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="onboarding-brand">
          <span className="onboarding-icon"><StepIcon className="w-5 h-5" /></span>
          <span>PLACIFY / {role.toUpperCase()} TOUR</span>
        </div>

        <h2 id="onboarding-title">{content.title}</h2>
        <p id="onboarding-description" className="onboarding-intro">{content.intro}</p>

        <div className="onboarding-progress" aria-label={`Step ${stepIndex + 1} of ${content.steps.length}`}>
          {content.steps.map((item, index) => (
            <span
              key={item.title}
              className={index <= stepIndex ? 'is-active' : ''}
            />
          ))}
          <span className="onboarding-step-count">{stepIndex + 1} / {content.steps.length}</span>
        </div>

        <div className="onboarding-step">
          <span className="onboarding-step-icon"><StepIcon className="w-5 h-5" /></span>
          <div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
            <span className="onboarding-location">Find it in <strong>{step.location}</strong></span>
          </div>
        </div>

        <div className="onboarding-actions">
          <button type="button" className="onboarding-skip" onClick={onClose}>
            Skip tour
          </button>
          <div className="onboarding-navigation">
            {stepIndex > 0 && (
              <button
                type="button"
                className="onboarding-back"
                onClick={() => setStepIndex((current) => current - 1)}
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
            )}
            {stepIndex < content.steps.length - 1 ? (
              <button
                type="button"
                className="onboarding-next"
                onClick={() => setStepIndex((current) => current + 1)}
              >
                Next
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button type="button" className="onboarding-next" onClick={onClose}>
                Get started
                <Check className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default OnboardingTour;
