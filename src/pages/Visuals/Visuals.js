import { Link, useNavigate } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';
import { supabase } from '../../services/SupabaseClient';
import './Visuals.css';

function Visuals() {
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
            <div className="ff-container visuals-section-padding">
                <h1>Visuals and Diagrams</h1>
                <p className="ff-subtitle">Dive into the technical breakdown of how FlexFit tracks and corrects your form.</p>
            </div>
        </header>

        <main>
            <section className="ff-section alt">
                <div className="ff-container">
                    <h2>System Architecture</h2>
                    <p className="ff-lead">
                        Understanding the overall structure and interactions within the FlexFit application.
                    </p>
                    <div className="ff-cards">
                        <div className="ff-card">
                            <img src="/FlexFit Context Diagram.png" alt="Context Level Diagram" />
                            <h3>Context Level Diagram</h3>
                            <p>An overview of the FlexFit application's primary external entities and their interactions.</p>
                        </div>
                        <div className="ff-card">
                            <img src="/FlexFit Level 1 DFD.png" alt="Level 1 Diagram" />
                            <h3>Level 1 Data Flow Diagram</h3>
                            <p>A breakdown of the main processes within the FlexFit application and how data flows between them.</p>
                        </div>
                        <div className="ff-card">
                            <img src="/FlexFit Use Case Diagram.png" alt="Use Case Diagram" />
                            <h3>Use Case Diagram</h3>
                            <p>Illustrates the different functionalities users can perform within the FlexFit application.</p>
                        </div>
                    </div>
                </div>
            </section>
        </main>

        <section className="ff-cta-band">
            <div className="ff-container band">
                <h2>Ready to explore the technology?</h2>
                <p>Download FlexFit and experience AI-powered form correction.</p>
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

export default Visuals;
