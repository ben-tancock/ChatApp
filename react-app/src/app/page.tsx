'use client';
import Image from 'next/image';
import styles from './page.module.css';
import Folder from './components/FileStructure/Folder';
import Login from './components/Login/Login';
import { useContext, useEffect, useState } from 'react';
// import CameraContextProvider, { useCameraContext } from './components/CameraContext/CameraContext';
import React from 'react';

// import { PanZoomProvider, PanZoom, useSafeGestures } from 'react-pan-and-zoom';
import { useRef } from 'react';
import { AnimatePresence, motion, useMotionValue } from 'framer-motion';

import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Link from 'next/link';

import ChatRoom from './components/ChatRoom/ChatRoom';

/* re-import (and remove io socket import below) when you've got the basics and are ready to move socket logic into its own hook */
// import { useSocket } from '../hooks/useSocket';

// this will be moved later to a hook, just need to get my bearings for now...
import io, { Socket } from 'socket.io-client';

export default function Home() {

	// Login state management
	const [isLoggedIn, setIsLoggedIn] = useState(false);
	const [currentUser, setCurrentUser] = useState('');

	// Function to handle successful login
	const handleLogin = (username: string) => {
		setCurrentUser(username);
		setIsLoggedIn(true);
	};

	// Function to handle logout, need to implement still...
	const handleLogout = () => {
		setIsLoggedIn(false);
		setCurrentUser('');
	};

		// If not logged in, show login screen
	if (!isLoggedIn) {
		return <Login onLogin={handleLogin} />;
	} else{
			return (
				<ChatRoom username={currentUser} />
			);

	}


}
