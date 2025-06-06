import { motion, AnimatePresence } from 'framer-motion';
import { FaFileAlt, FaFolder } from 'react-icons/fa';
import React, { ReactNode, useState, lazy } from 'react';
import { getDirectories } from '@/hooks/directoryHook';
import { folderMotionProps } from '@/app/animations';
import customStyles from '@/app/custom.module.css';


type Coords = { x: number; y: number };

interface FileProps {
	name: string; // Folder name
	sizeOverride?: number; // can override original icon size
	coords?: Coords;
	module?: React.ComponentType; // Contents of the folder (files or subfolders)
	parent?: ReactNode;
	parentOpen?: boolean;
}

// a files contents should be a component always, just to make shit simple
export default function File({ name, sizeOverride, coords, module, parentOpen }: FileProps) {
	const [isOpen, setIsOpen] = useState(false);

	const toggleFolder = () => {
		console.log('TEST IS OPEN!!!');
		setIsOpen((openState) => !openState);
	};
	
	

	const getFileIconText = () => {
		return (
			<div className={customStyles.fileorfolder}>
				<FaFileAlt
					size={70}
					onClick={(e) => {
						toggleFolder();
						// e.stopPropagation();
					}}
					style={{ cursor: 'pointer' }}
				></FaFileAlt>
				<p className={customStyles.fileorfoldertext}>
					{name.length === 0 ? 'Folder' : name}
				</p>
			</div>
		);
	};

	// we're passing in /Folder
	const { directories, loadingDirs, errorDirs } = getDirectories(name);

	return (
		<AnimatePresence>
			<motion.div
				style={{
					display: 'flex',
					// border: '8px solid green', // Medium thick grey border
					// width: 'auto',
					// height: 'auto',
				}}
				layout="position"
				// {...folderMotionProps}
			>
				<div
					style={{
						position: 'static', // Parent folder is the positioning context
						display: 'flex',
						flexDirection: 'column',
						alignItems: 'center',
						justifyContent: 'center',
						border: '8px solid green', // Medium thick grey border
						width: 'auto',
					}}
				>
					{parentOpen && getFileIconText()}
				</div>

				{/* Folder Contents */}

				{isOpen && (
					
					<motion.div style={{ border: 'solid blue' }}>
						{/* Render the module component */}
						{module ? React.createElement(module) : null}
					</motion.div>
				)}
			</motion.div>
		</AnimatePresence>
	);
}
