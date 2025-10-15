
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser, supabase } from '../../services/SupabaseClient';
import './Login.css';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [checkingSession, setCheckingSession] = useState(true);
    const navigate = useNavigate();

    useEffect (() => {
        const handleSession = async () => {
            const {data: { session }} = await supabase.auth.getSession();
            if (session) {
                console.log('Active session found. User is already logged in.');
                navigate('/home', {replace: true});
            } else {
                await supabase.auth.signOut();
                console.log('No active session found. User signed out.');
            }
            setCheckingSession(false);
        };

        handleSession();
    }, [navigate]);


    const handleLogin = async (e) => {
        e.preventDefault();

        const { user, error } = await loginUser(email, password);

        if (error) {
            setErrorMessage(error.message || 'Failed to login. Please check your credentials.');
            return;
        }
        setErrorMessage(''); 

        console.log('Logged in user:', user);
        navigate('/home');
    };

    const handleRegister = () => {
        navigate('/register');
    };

    if (checkingSession) {
        return (
            <div className="loading-screen">
                <img src="/flexfit_loading.gif" alt="Loading..." style={{ width: 120, height: 120 }} />
            </div>
        );
    }


    return (
        <div className="login-container">
            <div className="login-card">
                <h2>Login</h2>
                <form onSubmit={handleLogin}>
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <div className="password-input-container">
                            <input
                                type={showPassword ? "text" : "password"}
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                required
                            />
                            <button
                                type="button"
                                className="toggle-password"
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? (
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                                        <line x1="1" y1="1" x2="23" y2="23" />
                                    </svg>
                                ) : (
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                        <circle cx="12" cy="12" r="3" />
                                    </svg>
                                )}
                            </button>
                        </div>
                        {errorMessage && (
                            <div className="error-message">
                                {errorMessage}
                            </div>
                        )}
                    </div>
                    <div className="register-link-container">
                        <span>Don't have an account? </span>
                        <button
                            type="button"
                            className="register-link"
                            onClick={handleRegister}
                        >
                            Register
                        </button>
                    </div>
                    <button type="submit" className="login-button">
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;
