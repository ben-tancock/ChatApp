'use client';
import Image from 'next/image';
import styles from './page.module.css';
import Folder from './components/FileStructure/Folder';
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

/* re-import (and remove io socket import below) when you've got the basics and are ready to move socket logic into its own hook */
// import { useSocket } from '../hooks/useSocket';

// this will be moved later to a hook, just need to get my bearings for now...
import io, { Socket } from 'socket.io-client';

export default function Home() {

	// don't think I want to implement room yet...
	const room = 'general';
	
	// State for messages
	const [messages, setMessages] = useState([]);
	
	// this is how AI wanted me to implement but it did too much at once, let's just start simple...
	// const { socket, messages, connected, sendMessage, joinRoom } = useSocket(room);

	const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:5000';
	const newSocket = io(SERVER_URL);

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
		loadExistingMessages(room);
	}, []);

	const handleSendMessage = () => {
		let text = "";
		if(textAreaRef.current){
			text = textAreaRef.current.value;
		}
		console.log("test sendclick: " + text);

		newSocket.emit('send_message', {
			username: "testuser",
			message: text.trim()
		});

		// Optional: clear the textarea after sending
		// if(textAreaRef.current) {
		// 	textAreaRef.current.value = '';
		// }
	}

	newSocket.on("messages_updated", (data) => {
		// Handle the updated messages
		// should probably just have the server include the messages in data instead of this...
		loadExistingMessages(room);
	});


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
				{/* <AnimatePresence>
					<motion.div
						// drag={false}
						// style={{
						// 	x,
						// 	y,
						// 	position: 'absolute',
						// }}
						layout
						
					>
						<Folder
							name=""
							directory=""
							coords={{ x: 500, y: 250 }}
							key="top"
							isFirst={true}
							// onMoveDiv={moveDivToPosition}
						></Folder>

					</motion.div>

				</AnimatePresence> */}

				{/* Chat Room UI */}
				<div style={{
					width: '80%',
					height: '70%',
					display: 'flex',
					flexDirection: 'column',
					border: '1px solid #ccc',
					borderRadius: '10px',
					backgroundColor: '#fff',
					boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
				}}>
					{/* Chat Header */}
					<div style={{
						padding: '15px',
						borderBottom: '1px solid #eee',
						backgroundColor: '#432874',
						color: 'white',
						borderRadius: '10px 10px 0 0',
						display: 'flex',
						justifyContent: 'space-between',
						alignItems: 'center'
					}}>
						<h3 style={{ margin: 0, fontSize: '18px' }}>Chat Room</h3>
						<button style={{
							padding: '8px 16px',
							backgroundColor: 'transparent',
							color: 'white',
							border: '1px solid white',
							borderRadius: '5px',
							cursor: 'pointer'
						}}>
							Sign Out
						</button>
					</div>

					{/* Messages Area */}
					<div
						ref={messagesContainerRef}
						style={{
						flex: 1,
						padding: '15px',
						overflowY: 'auto',
						backgroundColor: '#f9f9f9',
						display: 'flex',
						flexDirection: 'column',
						gap: '10px'
					}}>

						<ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
							{messages.slice().reverse().map((msg: any, index: number) => (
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

						{/* Sample Messages */}
						{/* <div 
							style={{
							padding: '10px',
							backgroundColor: '#e3f2fd',
							borderRadius: '10px',
							alignSelf: 'flex-start',
							maxWidth: '70%'
						}}>
							<div 
								style={{ fontSize: '12px', color: '#666', marginBottom: '5px' }}>System - 12:00 PM</div>
							<div>Welcome to the chat room!</div>
						</div>
						<div 
							style={{
							padding: '10px',
							backgroundColor: '#c8e6c9',
							borderRadius: '10px',
							alignSelf: 'flex-end',
							maxWidth: '70%'
						}}>
							<div 
								style={{ fontSize: '12px', color: '#666', marginBottom: '5px' }}>You - 12:01 PM</div>
							<div>Hello everyone!</div>
						</div> */}


					</div>
					

					{/* Input Area */}
					<div style={{
						padding: '15px',
						borderTop: '1px solid #eee',
						display: 'flex',
						gap: '10px',
						alignItems: 'flex-end'
					}}>
						<textarea
							placeholder="Type your message..."
							ref={textAreaRef}
							style={{
								flex: 1,
								padding: '12px',
								border: '1px solid #ddd',
								borderRadius: '20px',
								resize: 'none',
								maxHeight: '100px',
								minHeight: '40px',
								fontFamily: 'inherit',
								fontSize: '14px',
								outline: 'none'
							}}
							rows={1}
						/>
						<button
							style={{
								padding: '12px 20px',
								backgroundColor: '#432874',
								color: 'white',
								border: 'none',
								borderRadius: '20px',
								cursor: 'pointer',
								fontSize: '14px'
							}}
							onClick={handleSendMessage}
						>
							Send
						</button>
					</div>
				</div>

			</main>
		</div>
	);
}
