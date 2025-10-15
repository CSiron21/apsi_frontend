import { Link, useNavigate } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';
import { supabase } from '../../services/SupabaseClient';
import './Guide.css';

function Guide() {
    const navigate = useNavigate();

    const downloadApk = () => {
        const link =  document.createElement('a');
        link.href = 'flexfit.apk';
        link.download = 'flexfit.apk';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleLogout = async () => {
        await supabase.auth.signOut();
        navigate('/');
    };

  const Navigation = () => (
    <nav className="ff-nav">
        <div className="ff-brand">
            <img src="/flexfit_logo.png" alt="FlexFit logo" className="ff-logo" />
            <span>FlexFit</span>
            <a className="ff-btn logout" onClick={handleLogout}>Logout</a>          
        </div>
        <div className="ff-actions">
            <HashLink className="ff-btn ghost" to="/home#features">Features</HashLink>
            <HashLink className="ff-btn ghost" to="/home#how-it-works">How it works</HashLink>
            <Link className="ff-btn ghost" to="/guide">User Guide</Link>
            <Link className="ff-btn ghost" to="/visuals">Visuals</Link>
            <a className="ff-btn primary" href='#' onClick={
            (e) => {
                e.preventDefault();
                downloadApk();
            }
            }>Download</a>
        </div>
    </nav>
  );

  return (
    <div className="flexfit">
        <header className="ff-hero">
            <Navigation />
            <div className="ff-container guide-section-padding">
                <h1>System Interface & User Guide</h1>
                <p className="ff-subtitle">A comprehensive guide to FlexFit: from setup and exercise selection to understanding your real-time feedback.</p>
            </div>
        </header>

        <main>
            <section className="ff-section">
                <div className="ff-container">
                    <h2>Requirements</h2>
                    <ul className="ff-feature-list" style={{gridTemplateColumns: '1fr'}}>
                        <li>
                            <span className="fi">📱</span>
                            Android device with front camera
                        </li>
                        <li>
                            <span className="fi">⚙️</span>
                            Quad-core CPU
                        </li>
                        <li>
                            <span className="fi">💾</span>
                            2 GB of RAM
                        </li>
                        <li>
                            <span className="fi">⚡</span>
                            GPU supporting NNAPI is recommended (but not required) for lower latency
                        </li>
                    </ul>
                </div>
            </section>

            <section className="ff-section alt">
                <div className="ff-container">
                    <h2>Getting Started</h2>
                    {/* Preparing the App */}
                    <div className="ff-card guide-card">
                        <h3>1. Preparing the App</h3>
                        
                        <div className="guide-image-container">
                            <div className="app-loading-crop-window">
                                <img
                                    src="/app loading.PNG"
                                    alt="App launch screenshot"
                                    className="app-loading-image"
                                />
                            </div>
                        </div>

                        <ul className="ff-feature-list guide-feature-list">
                            <li>
                                <span className="fi">➡️</span>
                                Launch **FlexFit** and allow camera access when prompted.
                            </li>
                            <li>
                                <span className="fi">⏳</span>
                                Wait a few seconds for the app to load fully.
                            </li>
                        </ul>
                    </div>

                    {/* Camera Setup */}
                    <div className="ff-card guide-card">
                        <h3>2. Camera Setup</h3>
                        <p className="ff-lead guide-lead">
                            Ensure optimal camera positioning for accurate skeletal tracking.
                        </p>
                        <ul className="ff-feature-list guide-feature-list">
                            <li>
                                <span className="fi">👁️</span>
                                Ensure your full body is visible in the camera frame.
                            </li>
                            <li>
                                <span className="fi">💡</span>
                                Use adequate lighting for best tracking.
                            </li>
                            <li>
                                <span className="fi">🧹</span>
                                Keep the surround area clear.
                            </li>
                        </ul>
                    </div>

                    {/* Selecting an Exercise */}
                    <div className="ff-card guide-card">
                        <h3>3. Selecting an Exercise</h3>
                        <div className="guide-image-gallery">
                            <img src="/burger icon.jpg" alt="Burger icon and exercise selection" className="guide-image" />
                        </div>
                        <ul className="ff-feature-list guide-feature-list">
                            <li>
                                <span className="fi">👆</span>
                                Tap the **burger icon** (three lines) at the lower left of the screen.
                            </li>
                            <li>
                                <span className="fi">↔️</span>
                                The exercise panel opens.
                            </li>
                            <li>
                                <span className="fi">✅</span>
                                Select the exercise you want to perform.
                            </li>
                        </ul>
                    </div>

                    {/* Starting and Stopping a Session */}
                    <div className="ff-card guide-card">
                        <h3>4. Starting and Stopping a Session</h3>
                        <div className="guide-image-gallery">
                            <img src="/start and stop.jpg" alt="Start and Stop buttons" className="guide-image" />
                        </div>
                        <ul className="ff-feature-list guide-feature-list">
                            <li>
                                <span className="fi">▶️</span>
                                Tap **Start** to begin tracking. Feedback begins immediately.
                            </li>
                            <li>
                                <span className="fi">⏹️</span>
                                Tap **Stop** to end the session at any time.
                            </li>
                        </ul>
                    </div>

                    {/* Understanding Feedback */}
                    <div className="ff-card guide-card">
                        <h3>5. Understanding Feedback</h3>
                        <div className="guide-image-gallery">
                            <img src="/app use example.png" alt="Feedback screen with score and overlay" className="guide-image" />
                        </div>
                        <ul className="ff-feature-list guide-feature-list">
                            <li>
                                <span className="fi">💯</span>
                                **Percentage Score:** Shows exercise accuracy in percentage format.
                            </li>
                            <li>
                                <span className="fi">🚦</span>
                                **Color Indicator:**
                                <ul>
                                    <li>Red – Poor form</li>
                                    <li>Yellow – Moderate form</li>
                                    <li>Green – Correct form</li>
                                </ul>
                            </li>
                            <li>
                                <span className="fi">🗣️</span>
                                **Text Guidance:** Provides live instructions.
                            </li>
                            <li>
                                <span className="fi">💀</span>
                                **Skeletal Overlay:** Highlights body parts.
                            </li>
                        </ul>
                    </div>

                </div>
            </section>
        </main>

        <section className="ff-cta-band">
            <div className="ff-container band">
                <h2>Ready to improve your technique?</h2>
                <p>Download FlexFit and train with confidence.</p>
                <a className="ff-btn primary lg" href='#' onClick={
                (e) => {
                    e.preventDefault();
                    downloadApk();
                }
                }>Download FlexFit</a>                
            </div>
        </section>

        <footer className="ff-footer">
            <div className="ff-container">
                <div className="foot-left">© {new Date().getFullYear()} FlexFit</div>
                <div className="foot-right">
                    <HashLink to="home#features">Features</HashLink>
                    <HashLink to="home#how-it-works">How it works</HashLink>
                    <Link to="/visuals">Visuals</Link>
                    <Link to="/guide">User Guide</Link>
                    <a href='#' onClick={
                    (e) => {
                        e.preventDefault();
                        downloadApk();
                    }
                    }>Download</a>
                </div>
            </div>
        </footer>
    </div>
  );
}

export default Guide;
