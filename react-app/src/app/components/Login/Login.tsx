'use client'
import { useEffect, useRef, useState } from 'react';
import './Login.css';

import io, { Socket } from 'socket.io-client';

interface LoginProps {
	onLogin: (username: string) => void;
}

export default function Login({ onLogin }: LoginProps) {
	// const [username, setUsername] = useState('');
	// const [password, setPassword] = useState('');

	const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:5000';
	let newSocket = useRef<Socket | null>(null);
	const usernameRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);

	useEffect(() => {
		newSocket.current = io(SERVER_URL);


	}, []);

	function handleManualLogin() {
		const username = usernameRef.current?.value || '';
		const password = passwordRef.current?.value || '';
		if (username.trim()) {
			
			// Handle manual login - call the onLogin callback
			console.log('Manual login with username and pw:'+ username + ' ' + password);


			newSocket.current?.emit('user_login', {
				username: username,
				password: password
			});

			newSocket.current?.on("logged_in", (loginSuccessful) => {
				console.log("TEST LOGGED_IN");
				loginSuccessful ? onLogin(username.trim()) : alert('wrong password');
			});


		} else {
			alert('Please enter a username');
		}
	};
	

	function handleGoogleLogin() {
		// Google login placeholder
		console.log('Google login clicked');
		alert('Google sign-in functionality coming soon!');
	};

	return (
		<div className="login-container">
			<div className="login-card">
				<h1 className="login-title">Welcome to ChatRoom</h1>
				<p className="login-subtitle">Choose how you'd like to join</p>
				
				{/* Manual Login Section */}
				<div className="login-section">
					<h2 className="section-title">Quick Join</h2>
					<div className="input-group">
						<input
							type="text"
							placeholder="Enter your name"
							ref={usernameRef}
							onKeyPress={(e) => e.key === 'Enter' && handleManualLogin()}
							className="username-input"
						/>
						<input
							type="text"
							placeholder="Enter your password"
							ref={passwordRef}
							className="password-input"
						/>
						<button 
							onClick={handleManualLogin}
							className="manual-login-btn"
						>
							Join Chat
						</button>
					</div>
				</div>

				{/* Divider */}
				<div className="divider">
					<span>or</span>
				</div>

				{/* Google Login Section */}
				<div className="login-section">
					<h2 className="section-title">Sign in with Google</h2>
					<button 
						onClick={handleGoogleLogin}
						className="google-login-btn"
					>
						<svg className="google-icon" viewBox="0 0 24 24" width="20" height="20">
							<path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
							<path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
							<path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
							<path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
						</svg>
						Continue with Google
					</button>
				</div>
			</div>
		</div>
	);
}


