import { motion, AnimatePresence } from 'framer-motion';
import { FaFileAlt, FaFolder } from 'react-icons/fa';
import React, { ReactNode, useState } from 'react';
import { getDirectories } from '@/hooks/directoryHook';

// const importAll = (requireContext: __WebpackModuleApi.RequireContext) =>
// 	requireContext.keys().map((key) => {
// 		const pathParts = key.split('/'); // Split the path to detect folders
// 		const name = pathParts[pathParts.length - 1].replace('.tsx', ''); // Extract file or folder name
// 		return {
// 			name,
// 			component: requireContext(key).default, // Import the component
// 		};
// 	});

// const files = importAll(require.context('./Folders', true, /\.tsx$/));

type Coords = { x: number; y: number };

interface FileProps {
	name: string; // Folder name
	sizeOverride?: number; // can override original icon size
	coords?: Coords;
	module: React.ComponentClass; // Contents of the folder (files or subfolders)
	parent?: ReactNode;
}

// a files contents should be a component always, just to make shit simple
export default function File({ name, sizeOverride, /*coords,*/ module }: FileProps) {
	const [isOpen, setIsOpen] = useState(false);

	const toggleFolder = () => {
		setIsOpen((openState) => !openState);
	};


		// we're passing in /Folder
	const { directories, loadingDirs, errorDirs } = getDirectories(name);

	return (
		<div style={{ display: 'flex', alignItems: 'center' }}>
			<AnimatePresence>
				<motion.div
					style={{
						// display: 'flex',
						// alignItems: 'center',
						// marginRight: '10px',
						position: 'relative',
						left: '100px',
						marginTop: '50px',
						marginBottom: '50px',
						// transform: 'translate(-50%, -50%)', // Center the child folder
					}}
					onClick={(e) => {
						e.stopPropagation();
						toggleFolder();
					}}
				>
					<FaFileAlt
						size={sizeOverride ? sizeOverride : 30}
						style={{ cursor: 'pointer' }}
					></FaFileAlt>
					<p style={{ fontSize: '.8em' }}>
						{name.length == 0 ? 'Folder' : name}
					</p>
				</motion.div>
			</AnimatePresence>

			{/* Folder Contents */}

			<AnimatePresence>
				{isOpen && (
					<motion.div
						style={{
							border: 'solid grey',
							borderRadius: '8px',
							cursor: 'pointer',
							position: 'relative',
							left: '200px',
							marginTop: '50px',
							marginBottom: '50px',
							padding: '30px', // Add padding to encompass the bullets
							width: 'fit-content', // Ensure the border adjusts to content width
						}}
						initial={{ width: 0, opacity: 0 }}
						animate={{ width: 'auto', opacity: 1 }}
						exit={{ width: 0, opacity: 0 }}
						transition={{ duration: 0.5 }}
					>
						{/* Render the module component */}
						{React.createElement(module)}
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
}
