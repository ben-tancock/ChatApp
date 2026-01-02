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






export default function Home() {

	const x = useMotionValue(0);
	const y = useMotionValue(0);
	
	// Handler to move the motion.div
	// function moveDivToPosition(newX: number, newY: number) {
	// 	console.log("newX: " + newX);
	// 	console.log('newY: ' + newY);
	// 	x.set(newX);
	// 	y.set(newY);
	// }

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
					<div style={{
						flex: 1,
						padding: '15px',
						overflowY: 'auto',
						backgroundColor: '#f9f9f9',
						display: 'flex',
						flexDirection: 'column',
						gap: '10px'
					}}>


						{/* Sample Messages */}
						<div style={{
							padding: '10px',
							backgroundColor: '#e3f2fd',
							borderRadius: '10px',
							alignSelf: 'flex-start',
							maxWidth: '70%'
						}}>
							<div style={{ fontSize: '12px', color: '#666', marginBottom: '5px' }}>System - 12:00 PM</div>
							<div>Welcome to the chat room!</div>
						</div>
						<div style={{
							padding: '10px',
							backgroundColor: '#c8e6c9',
							borderRadius: '10px',
							alignSelf: 'flex-end',
							maxWidth: '70%'
						}}>
							<div style={{ fontSize: '12px', color: '#666', marginBottom: '5px' }}>You - 12:01 PM</div>
							<div>Hello everyone!</div>
						</div>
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
						>
							Send
						</button>
					</div>
				</div>

			</main>
		</div>
	);

	// var something = camera.x;
}
