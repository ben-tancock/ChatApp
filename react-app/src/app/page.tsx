'use client';
import Image from 'next/image';
import styles from './page.module.css';
import Folder from './components/FileStructure/Folder';
import { useContext, useEffect, useState } from 'react';
// import CameraContextProvider, { useCameraContext } from './components/CameraContext/CameraContext';
import React from 'react';

// import { PanZoomProvider, PanZoom, useSafeGestures } from 'react-pan-and-zoom';
import { useRef } from 'react';
import { motion, useMotionValue } from 'framer-motion';







export default function Home() {

	const x = useMotionValue(0);
	const y = useMotionValue(0);
	
	// Handler to move the motion.div
	function moveDivToPosition(newX: number, newY: number) {
		console.log("newX: " + newX);
		console.log('newY: ' + newY);
		x.set(newX);
		y.set(newY);
	}

	return (
		<div className={styles.page} style={{ border: '10px solid green' }}>
			<main
				className={styles.main}
				style={{
					width: '100%',
					height: '100%',
					border: '10px solid pink',
				}}
			>
				
				<motion.div drag={false} 
					style={{
						x,
						y,
						position: 'absolute'
					}}
					
					> 
					<Folder
						name=""
						directory=""
						coords={{ x: 500, y: 250 }}
						key="top"
						isFirst={true}
						onMoveDiv={moveDivToPosition}
					></Folder>

					{/* <CameraContextProvider>
					<CameraContent />
				</CameraContextProvider> */}
				</motion.div>
			</main>
		</div>
	);

	// var something = camera.x;
}
