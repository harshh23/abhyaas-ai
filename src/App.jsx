import React, { useEffect, useMemo, useState } from "react";
import { Activity, ArrowLeft, ArrowRight, Award, BookOpen, BrainCircuit, Check, ChevronDown, CircleHelp, Clock3, Flame, GraduationCap, Home, LayoutDashboard, LogOut, Menu, Play, Search, Settings, ShieldCheck, Sparkles, Target, TrendingUp, Trophy, X } from "lucide-react";
import { assessments, questionSets, subjects } from "./data";

const initialStats = { attempts: 8, accuracy: 76, streak: 4, minutes: 325, recent: [] };
const readStats = () => {
  try { return { ...initialStats, ...JSON.parse(localStorage.getItem("abhyaas-stats") || "{}") }; }
  catch { return initialStats; }
};

function App() {
  const [page, setPage] = useState("dashboard");
  const [activeSubject, setActiveSubject] = useState("all");
  const [search, setSearch] = useState("");
  const [stats, setStats] = useState(readStats);
  const [currentAssessment, setCurrentAssessment] = useState(null);
  const [answers, setAnswers] = useState({});
  const [questionIndex, setQuestionIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [result, setResult] = useState(null);
  const [mobileNav, setMobileNav] = useState(false);

  useEffect(() => { localStorage.setItem("abhyaas-stats", JSON.stringify(stats)); }, [stats]);

  useEffect(() => {
    if (page !== "test" || secondsLeft <= 0) return;
    const timer = setInterval(() => setSecondsLeft(s => s - 1), 1000);
    return () => clearInterval(timer);
  }, [page, secondsLeft > 0]);

  useEffect(() => {
    if (page === "test" && secondsLeft === 0 && currentAssessment) finishTest();
  }, [secondsLeft]);

  const filtered = useMemo(() => assessments.filter(a =>
    (activeSubject === "all" || a.subjectId === activeSubject) &&
    `${a.title} ${a.subject}`.toLowerCase().includes(search.toLowerCase())
  ), [activeSubject, search]);

  const startTest = (assessment) => {
    setCurrentAssessment(assessment);
    setAnswers({});
    setQuestionIndex(0);
    setResult(null);
    setSecondsLeft(assessment.questions * 72);
    setPage("test");
  };

  const questions = currentAssessment ? questionSets[currentAssessment.subjectId] : [];
  const currentQuestion = questions[questionIndex];

  function finishTest() {
    if (!currentAssessment || result) return;
    const correct = questions.reduce((n, q, i) => n + (answers[i] === q.answer ? 1 : 0), 0);
    const attempted = Object.keys(answers).length;
    const wrong = attempted - correct;
    const score = Math.round((correct / questions.length) * 100);
    const newResult = { correct, wrong, skipped: questions.length - attempted, score, questions, answers, assessment: currentAssessment };
    setResult(newResult);
    setStats(s => ({ ...s, attempts: s.attempts + 1, accuracy: Math.round((s.accuracy * s.attempts + score) / (s.attempts + 1)), recent: [{ title: currentAssessment.title, score, date: new Date().toLocaleDateString("en-IN") }, ...s.recent].slice(0, 5) }));
    setPage("result");
  }

  const formatTime = (n) => `${Math.floor(n / 60).toString().padStart(2, "0")}:${(n % 60).toString().padStart(2, "0")}`;
  const nav = [{ id: "dashboard", label: "Dashboard", icon: LayoutDashboard }, { id: "practice", label: "Practice", icon: BookOpen }, { id: "progress", label: "My progress", icon: TrendingUp }];

  return <div className="app-shell">
    <aside className={`sidebar ${mobileNav ? "show" : ""}`}>
      <div className="brand"><div className="brand-mark"><BrainCircuit size={22}/></div><div><b>abhyaas<span>.ai</span></b><small>LEARN • PRACTICE • GROW</small></div><button className="mobile-close" onClick={() => setMobileNav(false)}><X size={18}/></button></div>
      <div className="workspace-label">WORKSPACE</div>
      <nav>{nav.map(item => <button key={item.id} className={`nav-item ${page === item.id ? "active" : ""}`} onClick={() => { setPage(item.id); setMobileNav(false); }}><item.icon size={18}/>{item.label}{item.id === "practice" && <span className="nav-count">4</span>}</button>)}</nav>
      <div className="sidebar-bottom">
        <div className="streak-card"><div className="streak-icon"><Flame size={18}/></div><div><b>{stats.streak} day streak</b><small>Keep the momentum going!</small></div></div>
        <button className="nav-item muted"><Settings size={18}/>Settings</button>
        <div className="profile"><div className="avatar">HG</div><div className="profile-text"><b>Student</b><small>Free account</small></div><ChevronDown size={16}/></div>
      </div>
    </aside>

    <main className="main">
      <header className="topbar">
        <button className="menu-btn" onClick={() => setMobileNav(true)}><Menu size={21}/></button>
        <div className="breadcrumb">Workspace <span>/</span> <b>{page === "test" ? "Assessment" : page === "result" ? "Results" : page === "progress" ? "My progress" : page === "practice" ? "Practice" : "Dashboard"}</b></div>
        <div className="top-actions"><div className="top-date">{new Date().toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })}</div><button className="icon-btn"><CircleHelp size={18}/></button><div className="top-avatar">HG</div></div>
      </header>

      {page === "dashboard" && <Dashboard stats={stats} setPage={setPage} startTest={startTest}/>}
      {page === "practice" && <section className="page-content">
        <div className="page-heading"><div><div className="eyebrow">YOUR LEARNING SPACE</div><h1>Practice makes progress.</h1><p>Choose a subject and sharpen your skills one question at a time.</p></div><div className="heading-graphic"><BookOpen size={28}/></div></div>
        <div className="subject-grid">{subjects.map(s => <button key={s.id} className={`subject-card ${s.color} ${activeSubject === s.id ? "selected" : ""}`} onClick={() => setActiveSubject(activeSubject === s.id ? "all" : s.id)}><div className="subject-icon">{s.icon}</div><div className="subject-name">{s.name}</div><div className="subject-meta">{s.sets} practice sets <span>•</span> {s.questions} questions</div><div className="progress-track"><i style={{ width: `${s.progress}%` }}/></div><div className="progress-caption">{s.progress}% completed</div></button>)}</div>
        <div className="section-head"><div><h2>Practice sets</h2><p>Short assessments designed to build consistency.</p></div><div className="filter-row"><div className="searchbox"><Search size={16}/><input placeholder="Search assessments" value={search} onChange={e => setSearch(e.target.value)}/></div><button className={`filter-chip ${activeSubject === "all" ? "on" : ""}`} onClick={() => setActiveSubject("all")}>All subjects</button></div></div>
        <div className="assessment-list">{filtered.map(a => <AssessmentRow key={a.id} assessment={a} onStart={startTest}/>) }{filtered.length === 0 && <div className="empty-state">No assessments match your search.</div>}</div>
      </section>}
      {page === "test" && currentAssessment && <section className="test-page">
        <div className="test-top"><button className="back-link" onClick={() => { if (confirm("Exit this assessment? Your answers will be lost.")) setPage("practice"); }}><ArrowLeft size={16}/> Exit assessment</button><div className="timer"><Clock3 size={16}/> {formatTime(secondsLeft)}</div></div>
        <div className="test-title"><div className="eyebrow">{currentAssessment.subject.toUpperCase()} • {currentAssessment.level.toUpperCase()}</div><h1>{currentAssessment.title}</h1><p>Question {questionIndex + 1} of {questions.length}</p></div>
        <div className="question-progress">{questions.map((q, i) => <button key={i} className={`${i === questionIndex ? "current" : ""} ${answers[i] !== undefined ? "answered" : ""}`} onClick={() => setQuestionIndex(i)}>{i + 1}</button>)}</div>
        <div className="question-card"><div className="question-number">QUESTION {String(questionIndex + 1).padStart(2, "0")}</div><h2>{currentQuestion.q}</h2><div className="option-list">{currentQuestion.options.map((opt, i) => <button key={i} className={`option ${answers[questionIndex] === i ? "chosen" : ""}`} onClick={() => setAnswers(a => ({ ...a, [questionIndex]: i }))}><span className="option-letter">{String.fromCharCode(65 + i)}</span><span>{opt}</span>{answers[questionIndex] === i && <Check size={17}/>}</button>)}</div></div>
        <div className="test-footer"><span>{Object.keys(answers).length} of {questions.length} answered</span><div><button className="btn secondary" disabled={questionIndex === 0} onClick={() => setQuestionIndex(i => i - 1)}>Previous</button>{questionIndex < questions.length - 1 ? <button className="btn primary" onClick={() => setQuestionIndex(i => i + 1)}>Next question <ArrowRight size={16}/></button> : <button className="btn primary" onClick={finishTest}>Submit assessment <Check size={16}/></button>}</div></div>
      </section>}
      {page === "result" && result && <Result result={result} onPractice={() => setPage("practice")} onDashboard={() => setPage("dashboard")}/>}
      {page === "progress" && <Progress stats={stats}/>}
    </main>
  </div>;
}

function AssessmentRow({ assessment, onStart }) {
  return <div className="assessment-row"><div className={`assessment-symbol ${assessment.subjectId}`}><BookOpen size={20}/></div><div className="assessment-info"><div className="assessment-title">{assessment.title} <span className="tag">{assessment.tag}</span></div><div className="assessment-sub">{assessment.subject} <span>•</span> {assessment.level} <span>•</span> {assessment.questions} questions</div></div><div className="assessment-time"><Clock3 size={14}/>{assessment.duration}</div><button className="btn small-btn" onClick={() => onStart(assessment)}>Start <ArrowRight size={15}/></button></div>;
}

function Dashboard({ stats, setPage, startTest }) {
  return <section className="page-content">
    <div className="welcome-row"><div><div className="eyebrow">TUESDAY, LET'S MAKE IT COUNT</div><h1>Good to see you, <span>Student.</span> <span className="wave">✦</span></h1><p>Small steps every day lead to big results. Ready for today's practice?</p></div><div className="welcome-badge"><div className="badge-orbit"><GraduationCap size={30}/></div><span>YOUR GOAL<br/><b>SSC CGL</b></span></div></div>
    <div className="hero-card"><div className="hero-copy"><div className="hero-kicker"><Sparkles size={14}/> YOUR DAILY PRACTICE</div><h2>Learn smarter.<br/><em>Perform better.</em></h2><p>Build exam confidence with focused practice, clear explanations and progress that you can actually track.</p><button className="hero-button" onClick={() => startTest(assessments[0])}>Start a quick test <ArrowRight size={17}/></button></div><div className="hero-art"><div className="art-circle circle-one"/><div className="art-circle circle-two"/><div className="floating-note note-one"><Target size={17}/><span><b>Stay focused</b><small>One question at a time</small></span></div><div className="book-illustration"><div className="book-spine"/><div className="book-page"><div className="book-lines"/><div className="book-lines short"/><div className="book-check"><Check size={18}/></div></div></div><div className="floating-note note-two"><Award size={18}/><span><b>Keep improving</b><small>Progress over perfection</small></span></div></div></div>
    <div className="stats-grid"><Stat icon={<BookOpen size={18}/>} label="Tests attempted" value={stats.attempts} detail="+ Keep practising" tone="purple"/><Stat icon={<Target size={18}/>} label="Average accuracy" value={`${stats.accuracy}%`} detail="Across your attempts" tone="green"/><Stat icon={<Flame size={18}/>} label="Current streak" value={`${stats.streak} days`} detail="Build the habit" tone="orange"/><Stat icon={<Clock3 size={18}/>} label="Study time" value={`${Math.floor(stats.minutes / 60)}h ${stats.minutes % 60}m`} detail="Time well invested" tone="blue"/></div>
    <div className="dashboard-lower"><div className="panel recommended"><div className="section-head compact"><div><h2>Pick up where you left off</h2><p>Recommended practice for you</p></div><button className="text-link" onClick={() => setPage("practice")}>View all <ArrowRight size={15}/></button></div>{assessments.slice(0, 3).map(a => <AssessmentRow key={a.id} assessment={a} onStart={startTest}/>)}</div><div className="panel focus-panel"><div className="focus-top"><div><div className="eyebrow">YOUR FOCUS</div><h2>Consistency wins.</h2></div><div className="focus-icon"><BrainCircuit size={21}/></div></div><p>Set aside a little time each day. Regular practice helps you spot patterns, fix weak areas and build confidence.</p><div className="focus-tip"><Sparkles size={16}/><span><b>Today's tip</b> Review every incorrect answer before moving on to the next topic.</span></div><button className="btn outline full" onClick={() => setPage("progress")}>See my progress <ArrowRight size={15}/></button></div></div>
  </section>;
}

function Stat({ icon, label, value, detail, tone }) { return <div className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-detail">{detail}</div></div>; }

function Result({ result, onPractice, onDashboard }) {
  const [showReview, setShowReview] = useState(false);
  const feedback = result.score >= 80 ? "Strong work. Your fundamentals look solid — keep challenging yourself with mixed and timed sets." : result.score >= 60 ? "Good base. Review the explanations for missed questions and practise the topics where you lost marks." : "This attempt is useful feedback. Slow down, revisit the concepts and try the set again after revision.";
  return <section className="page-content result-page"><div className="result-heading"><div className="eyebrow">ASSESSMENT COMPLETE</div><h1>Your effort, measured.</h1><p>{result.assessment.title}</p></div><div className="result-card"><div className="score-ring" style={{ "--score": `${result.score}%` }}><div><b>{result.score}%</b><small>YOUR SCORE</small></div></div><div className="result-message"><div className="result-label"><Trophy size={17}/> PERFORMANCE SUMMARY</div><h2>{result.score >= 80 ? "Excellent progress!" : result.score >= 60 ? "You're getting there!" : "Every attempt teaches you."}</h2><p>{feedback}</p><div className="result-actions"><button className="btn primary" onClick={onPractice}>Practice another <ArrowRight size={16}/></button><button className="btn secondary" onClick={onDashboard}>Dashboard</button></div></div></div><div className="result-breakdown"><div className="breakdown-box"><span className="dot correct"/><small>Correct</small><b>{result.correct}</b></div><div className="breakdown-box"><span className="dot wrong"/><small>Incorrect</small><b>{result.wrong}</b></div><div className="breakdown-box"><span className="dot skipped"/><small>Skipped</small><b>{result.skipped}</b></div><div className="breakdown-box"><span className="dot total"/><small>Total</small><b>{result.questions.length}</b></div></div><div className="panel review-panel"><div className="section-head compact"><div><h2>Answer review</h2><p>Understand the why, not just the answer.</p></div><button className="btn secondary" onClick={() => setShowReview(!showReview)}>{showReview ? "Hide review" : "Review answers"} <ChevronDown size={15}/></button></div>{showReview && result.questions.map((q, i) => <div className="review-item" key={i}><div className="review-q"><b>Q{i + 1}. {q.q}</b><span className={result.answers[i] === q.answer ? "review-correct" : "review-wrong"}>{result.answers[i] === q.answer ? "Correct" : result.answers[i] === undefined ? "Skipped" : "Incorrect"}</span></div><p>Your answer: {result.answers[i] === undefined ? "Not attempted" : q.options[result.answers[i]]}</p><p>Correct answer: <b>{q.options[q.answer]}</b></p><div className="explanation"><Sparkles size={15}/>{q.explanation}</div></div>)}</div></section>;
}

function Progress({ stats }) {
  return <section className="page-content"><div className="page-heading"><div><div className="eyebrow">YOUR JOURNEY</div><h1>Progress, not perfection.</h1><p>A clear view of your practice habits and recent performance.</p></div><div className="heading-graphic"><TrendingUp size={28}/></div></div><div className="stats-grid progress-stats"><Stat icon={<BookOpen size={18}/>} label="Tests attempted" value={stats.attempts} detail="Total assessments" tone="purple"/><Stat icon={<Target size={18}/>} label="Average accuracy" value={`${stats.accuracy}%`} detail="Across attempts" tone="green"/><Stat icon={<Flame size={18}/>} label="Current streak" value={`${stats.streak} days`} detail="Keep it alive" tone="orange"/><Stat icon={<Clock3 size={18}/>} label="Study time" value={`${Math.floor(stats.minutes / 60)}h ${stats.minutes % 60}m`} detail="Recorded practice" tone="blue"/></div><div className="panel history-panel"><div className="section-head compact"><div><h2>Recent assessments</h2><p>Your latest practice attempts</p></div></div>{stats.recent.length ? stats.recent.map((r, i) => <div className="history-row" key={i}><div className="history-icon"><ShieldCheck size={18}/></div><div className="history-info"><b>{r.title}</b><small>{r.date}</small></div><div className="history-score">{r.score}%</div></div>) : <div className="empty-state"><Activity size={25}/><b>Your progress starts here.</b><span>Complete your first assessment to see your history.</span></div>}</div></section>;
}

