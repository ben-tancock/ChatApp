'use client';

import React, { useState, useEffect, useRef } from 'react';
// import { useSocket } from '../../../hooks/useSocket';
import './ChatRoom.css';
import styles from '../../page.module.css';


// import { PanZoomProvider, PanZoom, useSafeGestures } from 'react-pan-and-zoom';import AppBar from '@mui/material/AppBar';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Link from 'next/link';

import io, { Socket } from 'socket.io-client';

interface ChatRoomProps {
  username?: string;
  room?: string;
}

// TODO: 
// - store users in DB
// - implement passwords for users (implement hashing, encryption/decryption, etc.)
// - retrieve existing user if logging in
// - update timestamps in chatroom to have dates
// - update usrmst table to have values you want (don't need last seen, need password)
// - update adduser functions to reflect new table

// TO RUN DOCKER CONTAINER:
// docker run --name postgres -e POSTGRES_PASSWORD=password -p 5432:5432 -d postgres
export default function ChatRoom(userObj : ChatRoomProps){
	//////////////////////////////////////////////////////////////////////////////////////////////
	//////////////////////////////////// LOGIN STUFF /////////////////////////////////////////////
	//////////////////////////////////////////////////////////////////////////////////////////////

	// Login state management
	const [isLoggedIn, setIsLoggedIn] = useState(false);
	const [currentUser, setCurrentUser] = useState(userObj.username);

	// Function to handle successful login
	// const handleLogin = (username: string) => {
	// 	setCurrentUser(username);
	// 	setIsLoggedIn(true);
	// };

	// Function to handle logout
	const handleLogout = () => {
		setIsLoggedIn(false);
		setCurrentUser('');
		window.location.reload();
	};

	//////////////////////////////////////////////////////////////////////////////////////////////
	////////////////////////////////////// END LOGIN STUFF ///////////////////////////////////////
	//////////////////////////////////////////////////////////////////////////////////////////////

	// don't think I want to implement room yet...
	const room = 'general';
	
	// State for messages
	const [messages, setMessages] = useState([]);
	
	// this is how AI wanted me to implement but it did too much at once, let's just start simple...
	// const { socket, messages, connected, sendMessage, joinRoom } = useSocket(room);

	const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:5000';
	// const newSocket = io(SERVER_URL);
	let newSocket = useRef<Socket | null>(null);

	// need to have HTMLTextAreaElement to get .value from current object
	const textAreaRef = useRef<HTMLTextAreaElement>(null);
	// for auto-scrolling to bottom when messages update
	const messagesContainerRef = useRef<HTMLDivElement>(null);

	// Function to scroll to bottom of messages
	const scrollToBottom = () => {
		if (messagesContainerRef.current) {
			messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
		}
	};

	// do this when the room first loads
	// but also need something when the button is clicked to refresh new list of messages...
	const loadExistingMessages = async (room: string) => {
		try {
			const response = await fetch(`${SERVER_URL}/api/messages?room=${room}`);
			const data = await response.json();
			if (data.success) {
				setMessages(data.data);
				console.log("Messages loaded:", data.data);
				// Auto-scroll to bottom after loading messages
				setTimeout(() => scrollToBottom(), 100);
			}
		} catch (error) {
			console.error('Error loading messages:', error);
		}
	};

	// Load messages when component mounts
	useEffect(() => {
		console.log("test useEffect");
		newSocket.current = io(SERVER_URL);
		loadExistingMessages(room);
		newSocket.current.on("messages_updated", (data) => {
			// Handle the updated messages
			// should probably just have the server include the messages in data instead of this...
			loadExistingMessages(room);
		});

		
	}, []);

	const handleSendMessage = () => {
		let text = "";
		if(textAreaRef.current){
			text = textAreaRef.current.value;
		}
		console.log("test sendclick: " + text);

		newSocket.current?.emit('send_message', {
			username: userObj.username,
			message: text.trim()
		});

		//Optional: clear the textarea after sending
		if(textAreaRef.current) {
			textAreaRef.current.value = '';
		}
	}


  return (
			<div className={styles.page}>
				{/* --- Material UI AppBar Header --- */}
				<Box sx={{ width: '100%', height: '100%', position: 'relative' }}>
					<Box sx={{boxShadow: '0 10px 20px #1a181d3d'}}>
						<AppBar position="static" sx={{ background: '#432874', width: '100%', height: '250%'}}>
							<Toolbar sx={{ width: '100%', minHeight: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
								<Box sx={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
									<Button color="inherit" component={Link} href="/">Home</Button>
									<Button color="inherit" component={Link} href="/Features">Features</Button>
									<Button color="inherit" component={Link} href="/Aboutme">About Me</Button>
								</Box>
								{/* Empty Box to balance the space-between layout */}
								<Box sx={{ width: 48 }} />
							</Toolbar>
							<Typography
								variant="h6"
								sx={{
									position: 'absolute',
									top: '30%',
									left: '5%',
									// alignSelf: 'center',
									// transform: 'translateX(-50%)',
									// width: 'max-content',
									// pointerEvents: 'none',
									color: '#fff'
								}}
							>
								Please Hire Me (Please) 🔥
							</Typography>
						</AppBar>
					</Box>
					<Box sx={{ background: '#36205d', width: '100%', height: '450%', boxShadow: '0 10px 2px #1a181d3d'}}>
	
					</Box>
				</Box>
				<main
					className={styles.main}
					style={{
						// border: '10px solid pink',
						width: '100%',
						height: '100%',
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
					}}
				>
	
					{/* Chat Room UI */}
					<div id='chatroom'>
						{/* Chat Header */}
						<div id='chatheader'>
							<h3 style={{ margin: 0, fontSize: '18px' }}>Chat Room - Welcome, {currentUser}!</h3>
							<button id='signoutbutton' onClick={handleLogout}>
								Sign Out
							</button>
						</div>
	
						{/* Messages Area */}
						<div id='messagesarea' ref={messagesContainerRef}>
	
							<ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
								{messages.slice().reverse().map((msg: any, index: number) => ( // reverse message order
									<li key={index} style={{
										padding: '10px',
										backgroundColor: '#e3f2fd',
										borderRadius: '10px',
										alignSelf: 'flex-start',
										maxWidth: '70%',
										marginBottom: '10px'
									}}>
										<div style={{ fontSize: '12px', color: '#666', marginBottom: '5px' }}>
											{msg.username || 'Unknown'} - {new Date(msg.timestamp).toLocaleTimeString()}
										</div>
										<div>{msg.message}</div>
									</li>
								))}
							</ul>
						</div>
						
	
						{/* Input Area */}
						<div id='chattextareadiv'>
							<textarea id='chattextarea'
								placeholder="Type your message..."
								ref={textAreaRef}
								rows={1}
							/>
							<button id='sendbutton' onClick={handleSendMessage}>
								Send
							</button>
						</div>
					</div>
	
				</main>
			</div>
			);
};