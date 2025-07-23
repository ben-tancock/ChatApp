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
				<AnimatePresence>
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

				</AnimatePresence>
			</main>
		</div>
	);

	// var something = camera.x;
}
