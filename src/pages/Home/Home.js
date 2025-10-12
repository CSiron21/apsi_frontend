import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  const DOWNLOAD_LINK = 'https://drive.google.com/drive/folders/1I5RleE_zAGvwh-JOqYaizVX6wfFkm-Di';

  // Helper component for navigation to DRY up the code
  const Navigation = () => (
    <nav className="ff-nav">
        <div className="ff-brand">
            <img src="/flexfit_logo.jpg" alt="FlexFit logo" className="ff-logo" />
            <span>FlexFit</span>
        </div>
        <div className="ff-actions">
            <Link className="ff-btn ghost" to="/visuals">Visuals</Link>
            <Link className="ff-btn ghost" to="/guide">User Guide</Link>
            <a className="ff-btn ghost" href="#features">Features</a>
            <a className="ff-btn ghost" href="#how-it-works">How it works</a>
            <a className="ff-btn primary" href={DOWNLOAD_LINK} target="_blank" rel="noreferrer">Download</a>
        </div>
    </nav>
  );

  return (
    <div className="flexfit">
      <header className="ff-hero">
        <Navigation />

        <div className="ff-hero-grid">
          <div className="ff-hero-copy">
            <h1>Exercise Form Correction, in Real Time</h1>
            <p className="ff-subtitle">
              AI-powered guidance using MoveNet skeletal tracking and 1D CNNs to help you lift safer and smarter.
            </p>
            <div className="ff-cta">
              <a className="ff-btn primary lg" href={DOWNLOAD_LINK} target="_blank" rel="noreferrer">Download the App</a>
              <a className="ff-btn ghost lg" href="#summary">Learn more</a>
            </div>
            <div className="ff-metrics">
              <div className="metric"><span className="value">93.3%</span><span className="label">Overhead Press accuracy</span></div>
              <div className="metric"><span className="value">93.3%</span><span className="label">Bicep Curl accuracy</span></div>
              <div className="metric"><span className="value">86.7%</span><span className="label">Squat accuracy</span></div>
            </div>
          </div>
          <div className="ff-hero-visual">
            <div className="ff-phone">
              <img
                src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200&auto=format&fit=crop"
                alt="Athlete training"
                className="ff-hero-img"
              />
              <div className="ff-overlay-card">
                <div className="pose-skeleton">
                  {/* Static visualized keypoints */}
                  <div className="kp" />
                  <div className="kp" />
                  <div className="kp" />
                  <div className="kp" />
                  <div className="kp" />
                </div>
                <div className="ff-score">
                  <span>Form Score</span>
                  <strong>92%</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section id="summary" className="ff-section">
          <div className="ff-container">
            <h2>What is FlexFit?</h2>
            <p className="ff-lead">
              FlexFit delivers real-time exercise form correction through MoveNet skeletal tracking and 1D CNN movement analysis. It provides instant, percentage-based feedback to improve technique and reduce injury risk, validated with strong accuracy and high user satisfaction.
            </p>
            <div className="ff-cards">
              <div className="ff-card">
                <img src="https://images.unsplash.com/photo-1558611848-73f7eb4001a1?q=80&w=1200&auto=format&fit=crop" alt="Real-time feedback" />
                <h3>Real‑time Feedback</h3>
                <p>See correctness scores while you move — encouraging safer, more efficient reps.</p>
              </div>
              <div className="ff-card">
                <img src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1200&auto=format&fit=crop" alt="AI analysis" />
                <h3>AI Movement Analysis</h3>
                <p>MoveNet tracks your skeleton; 1D CNNs assess motion patterns for accurate guidance.</p>
              </div>
              <div className="ff-card">
                <img src="https://images.unsplash.com/photo-1554344728-77cf90d9ed26?q=80&w=1200&auto=format&fit=crop" alt="Validated results" />
                <h3>Validated Results</h3>
                <p>High accuracy across key lifts with strong precision, recall, and F1-scores.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="ff-section alt">
          <div className="ff-container">
            <h2>Features</h2>
            <ul className="ff-feature-list">
              <li>
                <span className="fi">✔</span>
                Immediate correctness scores to guide every rep
              </li>
              <li>
                <span className="fi">✔</span>
                Works with common exercises: overhead press, bicep curl, squats
              </li>
              <li>
                <span className="fi">✔</span>
                Optimized for performance efficiency and mobile responsiveness
              </li>
              <li>
                <span className="fi">✔</span>
                Built with strong security and maintainability practices
              </li>
            </ul>
          </div>
        </section>

        <section id="how-it-works" className="ff-section">
          <div className="ff-container">
            <h2>How it works</h2>
            <div className="ff-steps">
              <div className="ff-step">
                <span className="num">1</span>
                <h3>Capture</h3>
                <p>Your phone camera captures your movement while MoveNet tracks keypoints.</p>
              </div>
              <div className="ff-step">
                <span className="num">2</span>
                <h3>Analyze</h3>
                <p>1D CNNs evaluate motion patterns to estimate form correctness.</p>
              </div>
              <div className="ff-step">
                <span className="num">3</span>
                <h3>Improve</h3>
                <p>Get instant feedback and coaching cues to refine your form.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="ff-cta-band">
          <div className="ff-container band">
            <h2>Ready to lift smarter?</h2>
            <p>Download FlexFit and get AI guidance for safer, stronger training.</p>
            <a className="ff-btn primary lg" href={DOWNLOAD_LINK} target="_blank" rel="noreferrer">Download FlexFit</a>
          </div>
        </section>
      </main>

      <footer className="ff-footer">
        <div className="ff-container">
          <div className="foot-left">© {new Date().getFullYear()} FlexFit</div>
          <div className="foot-right">
            <Link to="/visuals">Visuals</Link>
            <Link to="/guide">User Guide</Link>
            <a href="#features">Features</a>
            <a href="#how-it-works">How it works</a>
            <a href={DOWNLOAD_LINK} target="_blank" rel="noreferrer">Download</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
