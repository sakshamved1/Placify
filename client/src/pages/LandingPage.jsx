import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, ShieldCheck, Zap, Activity, BarChart, Send, Briefcase, FileText, X, Bell, Search, TrendingUp, Users, Check, ChevronRight, GraduationCap } from 'lucide-react';
import PlacifyMark from '../components/PlacifyMark';

const LandingPage = () => {
  const [showTour, setShowTour] = useState(false);
  const [tourTab, setTourTab] = useState('student');

  const features = [
    {
      icon: FileText,
      title: 'ATS Resume Scoring',
      desc: 'Drag and drop your resume to receive an instantaneous compliance score and actionable improvement recommendations.',
    },
    {
      icon: Activity,
      title: 'Kanban Application Pipeline',
      desc: 'Track and visualize job application progression from submission, shortlisting, to selected status on an interactive Kanban board.',
    },
    {
      icon: Zap,
      title: 'Real-Time Alert Feed',
      desc: 'Get instant WebSockets-based updates the millisecond a recruiter schedules an interview or marks you as selected.',
    },
    {
      icon: ShieldCheck,
      title: 'Role-Based Dashboards',
      desc: 'Secure enterprise grade controls and analytics tailor-made for Students, Recruiters, and system Administrators.',
    },
  ];

  return (
    <div className="flex-1 flex flex-col pt-12 placify-landing">
      <section className="placify-hero">
        <div className="placify-hero-orb placify-hero-orb-one" />
        <div className="placify-hero-orb placify-hero-orb-two" />
        <div className="placify-hero-layout">
          <div className="placify-hero-copy">
            <div className="placify-eyebrow"><Sparkles size={14} /> Your career, connected</div>
            <h1>Find opportunities.<br /><span>Build your future.</span></h1>
            <p className="placify-hero-description">
              A smarter placement platform connecting students, universities, and recruiters.
            </p>
            <div className="placify-hero-actions">
              <Link to="/login?register=true" className="placify-button placify-button-primary">
                Explore Placify <ArrowRight size={17} />
              </Link>
              <button onClick={() => setShowTour(true)} className="placify-button placify-button-secondary">
                <span className="placify-play-icon">▶</span> Watch demo
              </button>
            </div>
            <div className="placify-social-proof">
              <div className="placify-avatar-stack" aria-hidden="true">
                <span className="placify-avatar"><GraduationCap size={16} /></span>
                <span className="placify-avatar placify-avatar-2"><Briefcase size={14} /></span>
                <span className="placify-avatar placify-avatar-3"><Users size={14} /></span>
              </div>
              <span className="placify-proof-divider" />
              <p>Made for every side<br /><strong>Students, teams & recruiters</strong></p>
            </div>
          </div>

          <div className="placify-preview-wrap" aria-label="Preview of the Placify student dashboard">
            <div className="placify-preview-glow" />
            <div className="placify-dashboard">
              <aside className="placify-dashboard-sidebar">
                <div className="placify-mini-brand"><PlacifyMark className="placify-logo-mark" /><strong>Placify</strong></div>
                <div className="placify-sidebar-items">
                  <span className="is-current"><Activity size={17} /></span>
                  <span><Briefcase size={17} /></span>
                  <span><FileText size={17} /></span>
                  <span><BarChart size={17} /></span>
                </div>
                <span className="placify-sidebar-bottom"><ShieldCheck size={17} /></span>
              </aside>
              <div className="placify-dashboard-main">
                <div className="placify-dashboard-topbar">
                  <div>
                    <span className="placify-dashboard-kicker">STUDENT OVERVIEW</span>
                    <h2>Your career at a glance</h2>
                  </div>
                  <div className="placify-dashboard-tools">
                    <span className="placify-search-pill"><Search size={13} /> Find a role</span>
                    <span className="placify-bell"><Bell size={15} /><i /></span>
                    <span className="placify-user-dot">S</span>
                  </div>
                </div>
                <div className="placify-metric-grid">
                  <div className="placify-metric">
                    <span className="placify-metric-icon violet"><Briefcase size={16} /></span>
                    <small>Applications</small><strong>12</strong>
                    <span className="placify-metric-note"><TrendingUp size={11} /> Your career, in motion</span>
                    <svg className="placify-sparkline" viewBox="0 0 110 28" aria-hidden="true"><path d="M2 23 C18 23 16 15 29 17 S44 24 55 15 S72 17 81 9 S96 12 108 2" /></svg>
                  </div>
                  <div className="placify-metric">
                    <span className="placify-metric-icon mint"><Sparkles size={16} /></span>
                    <small>Resume readiness</small><strong>86%</strong>
                    <span className="placify-metric-note"><Check size={11} /> Keep your profile fresh</span>
                    <div className="placify-progress"><span /></div>
                  </div>
                  <div className="placify-metric">
                    <span className="placify-metric-icon amber"><Users size={16} /></span>
                    <small>Recommended roles</small><strong>8</strong>
                    <span className="placify-metric-note">Picked for your skills</span>
                    <div className="placify-role-dots"><i /><i /><i /><i /><i /></div>
                  </div>
                </div>
                <div className="placify-activity-card">
                  <div className="placify-activity-heading"><strong>Recent activity</strong><span>View all <ChevronRight size={13} /></span></div>
                  <div className="placify-activity-row">
                    <span className="placify-company-mark company-google">G</span>
                    <span className="placify-company-name"><strong>Google</strong><small>Software Engineer</small></span>
                    <span className="placify-status status-applied">Applied</span><small className="placify-time">2d ago</small>
                  </div>
                  <div className="placify-activity-row">
                    <span className="placify-company-mark company-microsoft">M</span>
                    <span className="placify-company-name"><strong>Microsoft</strong><small>Product Intern</small></span>
                    <span className="placify-status status-review">In review</span><small className="placify-time">4d ago</small>
                  </div>
                  <div className="placify-activity-row">
                    <span className="placify-company-mark company-notion">N</span>
                    <span className="placify-company-name"><strong>Notion</strong><small>Frontend Developer</small></span>
                    <span className="placify-status status-shortlist">Shortlisted</span><small className="placify-time">1w ago</small>
                  </div>
                </div>
              </div>
              <div className="placify-floating-note"><span><Zap size={16} /></span><div><strong>One step closer</strong><small>Everything you need, in one place.</small></div></div>
            </div>
          </div>
        </div>
        <div className="placify-benefit-row">
          {[
            { icon: Zap, title: 'AI-powered insights', text: 'Know where your resume can improve.' },
            { icon: Briefcase, title: 'Better-fit roles', text: 'Find opportunities that fit your goals.' },
            { icon: Activity, title: 'Progress, made clear', text: 'Keep every application on track.' },
            { icon: ShieldCheck, title: 'Built around you', text: 'One place for your next career move.' },
          ].map((item) => {
            const Icon = item.icon;
            return <div className="placify-benefit" key={item.title}><span><Icon size={19} /></span><div><strong>{item.title}</strong><small>{item.text}</small></div></div>;
          })}
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="max-w-7xl mx-auto px-4 py-20 relative">
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white">A clearer path from campus to career</h2>
          <p className="text-slate-400 mt-3 font-light">Thoughtful tools to help you prepare, discover opportunities, and stay on top of every application.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div key={idx} className="glass-card p-6 rounded-2xl flex flex-col gap-4 text-left">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-white">{feature.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed font-light">{feature.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="placify-final-cta relative max-w-7xl mx-auto px-4 py-24 text-center flex flex-col items-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-brand-primary/10 rounded-full blur-[90px] pointer-events-none" />
        <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-white tracking-tight">Ready to land your dream role?</h2>
        <p className="mt-4 text-slate-400 font-light max-w-lg leading-relaxed text-sm">
          Take the next step with a workspace built to bring your placement journey together.
        </p>
        <Link
          to="/login?register=true"
          className="mt-8 px-8 py-4 rounded-2xl font-semibold bg-gradient-to-r from-brand-primary to-brand-secondary text-white hover:opacity-90 transition-all flex items-center gap-2 shadow-lg shadow-indigo-500/20 hover:-translate-y-0.5"
        >
          Register Now <ArrowRight className="w-4 h-4" />
        </Link>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-white/5 py-8 bg-slate-950/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <PlacifyMark className="placify-footer-mark" />
            <span className="font-heading font-bold text-white tracking-tight">Placify</span>
            <span>&copy; {new Date().getFullYear()} Placify Inc. All rights reserved.</span>
          </div>
          <div className="flex gap-6 font-medium">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Service</a>
            <a href="#" className="hover:text-slate-300">API Documentation</a>
          </div>
        </div>
      </footer>

      {/* Platform Walkthrough Tour Modal */}
      {showTour && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-2xl glass-panel border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl relative text-left flex flex-col gap-6">
            
            {/* Glow Accent */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-indigo-500/20 rounded-full blur-2xl pointer-events-none" />

            {/* Close Button */}
            <button 
              onClick={() => setShowTour(false)}
              className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-bold text-indigo-400 uppercase mb-2">
                <Sparkles className="w-3.5 h-3.5" /> Interactive Tour
              </div>
              <h3 className="font-heading text-2xl font-bold text-white">Explore Placify Core Features</h3>
              <p className="text-xs text-slate-400 font-light mt-1">
                Learn how Placify streamlines placements for students, recruiters, and admins.
              </p>
            </div>

            {/* Tab Links */}
            <div className="flex gap-2 border-b border-white/5 pb-3 overflow-x-auto">
              {[
                { id: 'student', label: 'Student Experience', icon: FileText },
                { id: 'recruiter', label: 'Recruiter Dashboard', icon: Briefcase },
                { id: 'admin', label: 'Admin Analytics', icon: BarChart },
              ].map(tab => {
                const TabIcon = tab.icon;
                const isSelected = tourTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setTourTab(tab.id)}
                    className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all border ${
                      isSelected
                        ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-300'
                        : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-white/5'
                    }`}
                  >
                    <TabIcon className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Tab Contents */}
            <div className="flex-1 min-h-[220px]">
              {tourTab === 'student' && (
                <div className="flex flex-col gap-4 animate-in fade-in duration-200">
                  <div className="p-4 rounded-2xl bg-white/[0.01] border border-white/5 flex gap-4">
                    <div className="p-3 h-fit rounded-xl bg-indigo-500/10 text-indigo-400">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col gap-1 text-left">
                      <h4 className="font-bold text-sm text-white">Google Gemini AI Match Analysis</h4>
                      <p className="text-xs text-slate-400 font-light leading-relaxed">
                        Compare your resume and skill vectors directly against real-time Indian IT listings. Instantly see fit metrics, gap analysis, and recommendations.
                      </p>
                    </div>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/[0.01] border border-white/5 flex gap-4">
                    <div className="p-3 h-fit rounded-xl bg-emerald-500/10 text-emerald-400">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col gap-1 text-left">
                      <h4 className="font-bold text-sm text-white">Instant ATS Resume Checker</h4>
                      <p className="text-xs text-slate-400 font-light leading-relaxed">
                        Upload your PDF resume to receive an automated score check based on keywords, structure alignments, and technical skills matches.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {tourTab === 'recruiter' && (
                <div className="flex flex-col gap-4 animate-in fade-in duration-200">
                  <div className="p-4 rounded-2xl bg-white/[0.01] border border-white/5 flex gap-4">
                    <div className="p-3 h-fit rounded-xl bg-indigo-500/10 text-indigo-400">
                      <Activity className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col gap-1 text-left">
                      <h4 className="font-bold text-sm text-white">WebSockets Application Tracking Kanban</h4>
                      <p className="text-xs text-slate-400 font-light leading-relaxed">
                        Manage candidates visually by dragging cards between statuses. Recruiter updates and custom panel notes are broadcast instantly to student views.
                      </p>
                    </div>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/[0.01] border border-white/5 flex gap-4">
                    <div className="p-3 h-fit rounded-xl bg-purple-500/10 text-purple-400">
                      <Send className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col gap-1 text-left">
                      <h4 className="font-bold text-sm text-white">Indian IT Jobs Feed Integration</h4>
                      <p className="text-xs text-slate-400 font-light leading-relaxed">
                        Create manual student job placements or sync external positions natively from Adzuna APIs with Lakhs Per Annum (LPA) mapping systems.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {tourTab === 'admin' && (
                <div className="flex flex-col gap-4 animate-in fade-in duration-200">
                  <div className="p-4 rounded-2xl bg-white/[0.01] border border-white/5 flex gap-4">
                    <div className="p-3 h-fit rounded-xl bg-indigo-500/10 text-indigo-400">
                      <BarChart className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col gap-1 text-left">
                      <h4 className="font-bold text-sm text-white">Unified System Placement Metrics</h4>
                      <p className="text-xs text-slate-400 font-light leading-relaxed">
                        Track correlation indices between student CGPA grades and offer success rates, average salary packages, and active enrollment ratios across departments.
                      </p>
                    </div>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/[0.01] border border-white/5 flex gap-4">
                    <div className="p-3 h-fit rounded-xl bg-emerald-500/10 text-emerald-400">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col gap-1 text-left">
                      <h4 className="font-bold text-sm text-white">Administrative Portal Settings</h4>
                      <p className="text-xs text-slate-400 font-light leading-relaxed">
                        Control student configurations, supervise recruiter verification statuses, and monitor server configurations centrally.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Buttons */}
            <div className="flex justify-end gap-3 pt-3 border-t border-white/5">
              <button
                onClick={() => setShowTour(false)}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10 hover:text-white transition-all"
              >
                Close Tour
              </button>
              <Link
                to="/login?register=true"
                className="px-5 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-brand-primary to-brand-secondary text-white hover:opacity-90 transition-all flex items-center gap-1.5"
              >
                Register & Start <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default LandingPage;
