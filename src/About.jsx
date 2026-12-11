import React from 'react';
import './About.css';

const topics = [
  'Live Chart Analysis','Real Market Examples','Practical Trading Sessions',
  'Structured Learning Modules','Risk Management Techniques','Trading Psychology',
  'Market Structure & Price Action','Smart Money Concepts (SMC)','ICT Trading Concepts',
  'Forex, Crypto & Gold Market Analysis'
];
const reasons = [
  'Trading industry experience since 2019','Practical market analysis','Live chart learning',
  'Professional trading framework','Step-by-step beginner guidance','Price Action methodology',
  'Smart Money Concepts (SMC) and ICT concepts','Forex, Crypto & Gold (XAUUSD) market education',
  'Risk management and trading psychology','Daily market observation',
  'Long-term skill development','Lifetime learning support','WhatsApp and Telegram community','Regular market updates'
];

export default function AboutPage() {
  return <div className="about-page">
    <header className="about-nav">
      <a className="about-brand" href="/"><span>V</span><b>VISHAL <i>TRADING ACADEMY</i></b></a>
      <nav><a href="/">Home</a><a className="active" href="/about">About</a><a href="/#curriculum">Curriculum</a><a href="/#contact">Contact</a><a className="about-nav-cta" href="/#enroll">Explore Program ↗</a></nav>
    </header>
    <main>
      <section className="about-hero">
        <div className="about-hero-grid"/>
        <div className="about-hero-copy"><span className="about-kicker">THE STORY BEHIND THE ACADEMY</span>
          <p className="about-overline">VISHAL TRADING ACADEMY <b> / ABOUT US</b></p>
          <h1>Trading is a skill.<br/><em>Master it with discipline.</em></h1>
          <p className="about-lead">We help aspiring traders understand the markets through structured education, practical chart analysis and a risk-first mindset—not shortcuts or unrealistic promises.</p>
          <a className="about-primary" href="/#curriculum">Explore the learning path <span>↗</span></a>
        </div>
        <div className="about-hero-art" aria-label="Trading education visual">
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
          <div className="about-monogram">V<span>TA</span></div>
          <div className="about-float float-top">EST. LEARNING · 2019+</div>
          <div className="about-float float-bottom"><b>45</b><span>DAY PROGRAM</span></div>
          <div className="about-hero-caption">LEARN <i>•</i> ANALYZE <i>•</i> EXECUTE</div>
        </div>
      </section>
      <section className="about-intro">
        <div className="about-side-label">01 / OUR APPROACH</div>
        <div><span className="about-kicker">ABOUT THE ACADEMY</span><h2>Build skill.<br/><em>Build understanding.</em></h2></div>
        <div className="about-intro-copy"><p className="about-statement">At Vishal Trading Academy, we believe trading is a professional skill—not gambling.</p><p>Our mission is to help beginners become confident, disciplined and knowledgeable traders by teaching real market concepts with practical chart analysis.</p><p>Our complete <strong>45-Day Basic to Advanced Trading Program</strong> is designed to build a strong foundation and guide students step by step. Whether you are new to trading or already have experience, the goal is to help you understand how financial markets work.</p></div>
      </section>
      <section className="about-mentor">
        <div className="about-mentor-visual"><div className="mentor-initial">V.</div><span>THE MENTOR</span><small>MARKET KNOWLEDGE · DISCIPLINE · PRACTICE</small></div>
        <div className="about-mentor-copy"><span className="about-kicker">02 / MEET YOUR MENTOR</span><h2>Learn with <em>Vishal.</em></h2><p>Vishal has been actively involved in the trading industry since 2019, studying market behaviour, Price Action, Market Structure, Smart Money Concepts (SMC), ICT concepts, Forex, Crypto, Gold (XAUUSD) and Risk Management.</p><p>His teaching approach focuses on understanding market logic through continuous learning, chart analysis and practical market observation. The emphasis is on discipline, structured learning and protecting capital—not shortcuts or unrealistic profit expectations.</p><div className="mentor-tags"><span>PRICE ACTION</span><span>SMC & ICT</span><span>RISK MANAGEMENT</span></div></div>
      </section>
      <section className="about-learning">
        <div className="about-section-heading"><span className="about-kicker">03 / THE LEARNING EXPERIENCE</span><h2>Knowledge that moves<br/><em>beyond theory.</em></h2><p>Students learn through a structured blend of concepts, chart work and guided practice.</p></div>
        <div className="about-topic-grid">{topics.map((topic,i)=><article key={topic}><span>0{i+1}</span><b>{topic}</b><i>↗</i></article>)}</div>
      </section>
      <section className="about-why">
        <div><span className="about-kicker">04 / WHY VISHAL TRADING ACADEMY</span><h2>A process built<br/>around <em>the trader.</em></h2><p>Long-term skill development starts with the right habits: patience, preparation, risk awareness and consistent practice.</p></div>
        <div className="about-reasons">{reasons.map((reason,i)=><div key={reason}><span>{String(i+1).padStart(2,'0')}</span>{reason}<b>+</b></div>)}</div>
      </section>
      <section className="about-mv">
        <article><span>OUR MISSION</span><h3>Make learning<br/><em>practical and disciplined.</em></h3><p>To create disciplined and knowledgeable traders through structured education based on real market concepts, practical chart analysis and professional risk management. We believe consistency, patience and proper education are foundations for better decision-making.</p></article>
        <article><span>OUR VISION</span><h3>Build trust through<br/><em>real understanding.</em></h3><p>To become one of India's trusted trading education platforms by helping students build real trading skills through practical learning, market understanding and continuous guidance.</p></article>
      </section>
      <section className="about-disclaimer"><b>A NOTE ON TRADING RISK</b><p>Trading in financial markets involves risk and may not be suitable for everyone. Education can build knowledge and discipline, but it cannot guarantee profits or remove market risk. Always make informed decisions and manage risk responsibly.</p></section>
      <section className="about-cta"><span className="about-kicker">YOUR NEXT STEP</span><h2>Start with knowledge.<br/><em>Grow with discipline.</em></h2><a className="about-primary" href="/#enroll">View course & pricing ↗</a></section>
    </main>
    <footer className="about-footer"><a className="about-brand" href="/"><span>V</span><b>VISHAL <i>TRADING ACADEMY</i></b></a><p>Professional trading education built on knowledge, practice and discipline.</p><div><a href="/">Home</a><a href="/about">About</a><a href="/#curriculum">Curriculum</a><a href="/#contact">Contact</a></div><small>© 2026 Vishal Trading Academy. Learn · Analyze · Trade</small></footer>
  </div>;
}
