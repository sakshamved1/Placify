import React, { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import OnboardingTour from '../components/OnboardingTour';
import StudentDashboard from './StudentDashboard';
import RecruiterDashboard from './RecruiterDashboard';
import AdminDashboard from './AdminDashboard';

const getOnboardingKey = (user) => {
  const identity = String(user._id || user.email || 'account').toLowerCase();
  return `placify:onboarding:v1:${user.role}:${identity}`;
};

const DashboardPage = () => {
  const { user } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const [showTour, setShowTour] = useState(false);
  const onboardingKey = user ? getOnboardingKey(user) : null;
  const role = user?.role;

  useEffect(() => {
    if (!onboardingKey || !['student', 'recruiter', 'admin'].includes(role)) return;

    if (searchParams.get('tour') === '1') {
      setShowTour(true);
      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete('tour');
      setSearchParams(nextParams, { replace: true });
      return;
    }

    if (localStorage.getItem(onboardingKey) !== 'complete') {
      setShowTour(true);
    }
  }, [role, onboardingKey, searchParams, setSearchParams]);

  const closeTour = useCallback(() => {
    if (onboardingKey) localStorage.setItem(onboardingKey, 'complete');
    setShowTour(false);
  }, [onboardingKey]);

  if (!user) return null;

  let dashboard;
  switch (user.role) {
    case 'student':
      dashboard = <StudentDashboard />;
      break;
    case 'recruiter':
      dashboard = <RecruiterDashboard />;
      break;
    case 'admin':
      dashboard = <AdminDashboard />;
      break;
    default:
      dashboard = (
        <div className="flex-1 flex items-center justify-center text-slate-400">
          Invalid account role configuration.
        </div>
      );
      break;
  }

  return (
    <>
      {dashboard}
      {showTour && <OnboardingTour role={user.role} onClose={closeTour} />}
    </>
  );
};

export default DashboardPage;
