import { FaFolder } from 'react-icons/fa';
import { AnimatePresence, motion } from 'motion/react';
import { ReactNode, useState } from 'react';
import React from 'react';
import Folder from './Folder';

// import fs from 'fs';
// import path from 'path';


const fs = require('fs');
const path = require('path');

const FOLDERS_PATH = path.join(
	process.cwd(),
	'src/app/components/FileStructure/Folders'
);

function getFolders() {
	const entries = fs.readdirSync(FOLDERS_PATH, { withFileTypes: true });

	return entries
		.filter((entry) => entry.isDirectory()) // Only include directories
		.map((folder) => folder.name); // Get folder names
}

const folders = getFolders();



const importAll = (requireContext: __WebpackModuleApi.RequireContext) =>
	requireContext.keys().map((key) => {
		const pathParts = key.split('/'); // Split the path to detect folders
		const name = pathParts[pathParts.length - 1].replace('.tsx', ''); // Extract file or folder name
		return {
			name,
			component: requireContext(key).default, // Import the component
		};
	});

// Enable recursive search
const files = importAll(require.context('./Folders', false, /\.tsx$/));

// Dynamically import all files and folders 1 layer deep
const context = require.context('./Folders', false, /\.(tsx|)$/); // Only 1 layer deep
const items = context.keys().map((key) => {
	const isFile = key.endsWith('.tsx'); // Check if it's a .tsx file
	const name = key.replace('./', '').replace('.tsx', ''); // Extract name
	return { name, isFile };
});


/**
 * ========================== STYLES ==========================
 */
const box = {
	width: 100,
	height: 100,
	display: 'grid',
	placeContent: 'center',
};

const transition = {
	duration: 0.8,
	delay: 0.5,
	ease: [0, 0.71, 0.2, 1.01],
};

const middleOfScreen = { x: 300, y: 300 };

/**
 * ============================================================
 */


interface MotionComponentProps {
	children: ReactNode; // Accepts any valid React children
}

export default function FileStructure() {
	// console.log(componentArr);

	// setup visibility config, default as true
	const [isVisible, toggleVisibility] = useState(false);

	// const compArr = React.Children.toArray(children);
	// function displayChild(pos){
	// 	return compArr[pos];
	// }

	// State to track visibility for each component
	const [visibleStates, setVisibleStates] = useState(
		files.map(() => false) // Initialize all components as hidden
	);

	// Toggle visibility for a specific component
	const toggleChildVisibility = (index: number) => {
		setVisibleStates((prevStates) =>
			prevStates.map((state, i) => (i === index ? !state : state))
		);
	};

	// so if we have 2 folders, = top bottom = ... angle =
	// for angle, if we have 2 I don't want the top and bottom to be 90 -90 or something that'd look dumb
	// let's just say 50 -50 for max

	const startAngle = (-60 * Math.PI) / 180; // Convert -60 degrees to radians
	const endAngle = (60 * Math.PI) / 180; // Convert 60 degrees to radians

	const angleStep = (endAngle - startAngle) / (files.length - 1 || 1);

	// const angleStep = Math.PI / ((compArr.length - 1) | 1);
	const radius = 150;
	const calculateCoordinates = (index: number) => {
		// Calculate the angle for the current child
		const angle = startAngle + angleStep * index;
		// const angle = angleStep * index - Math.PI / 2; // Start at -90 degrees
		var x = radius * Math.cos(angle) + middleOfScreen.x;
		var y = radius * Math.sin(angle) + middleOfScreen.y;

		const coords = { x, y };
		return coords;
	};

	// Calculate positions for child folders in a semi-circle
	// const childArray = React.Children.toArray(children);
	return (
		<div>
			<Folder name="Folders" sizeOverride={50} coords={middleOfScreen}>
				{/* 
					I want the folders contained in the parent to be arranged in a semi-circle
					around the parent folder

					So each node in the semi circle will need equal space from each other
					e.g. just 2 folders = top and bottom, 3 = top, mid, bottom, 4 = quarters
					so we need coordinates...
				
				*/}
				{items.map((file, index) => (
					<Folder
						name={file.name}
						key={index}
						coords={calculateCoordinates(index)}
					>
						{/* <file.component /> */}
					</Folder>
				))}
			</Folder>
		</div>
	);
}
