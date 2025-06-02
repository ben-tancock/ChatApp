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
	module: React.ComponentType; // Contents of the folder (files or subfolders)
	parent?: ReactNode;
	parentOpen?: boolean;
}

// a files contents should be a component always, just to make shit simple
export default function File({ name, sizeOverride, coords, module, parentOpen }: FileProps) {
	const [isOpen, setIsOpen] = useState(false);

	const toggleFolder = () => {
		console.log("TEST IS OPEN!!!");
		setIsOpen((openState) => !openState);
	};

	const getFileIconText = () => {
			return (
				<div
					style={{
						display: 'flex',
						flexDirection: 'column',
						alignItems: 'center',
						maxWidth: '100px',
						minWidth: '100px'
					}}
				>
					<FaFileAlt
						size={55}
						onClick={(e) => {
							toggleFolder();
							e.stopPropagation();
						}}
						style={{ cursor: 'pointer' }}
					></FaFileAlt>
					<p style={{ fontSize: '1.1em', textAlign: 'center', margin: 0 }}>
						{name.length === 0 ? 'Folder' : name}
					</p>
				</div>
			);
		};


		// we're passing in /Folder
	const { directories, loadingDirs, errorDirs } = getDirectories(name);

	return (
		<div
			style={{
				position: 'static', // Parent folder is the positioning context
				// display: 'inline-block', // Prevent the parent folder from stretching
				// margin: '10px',
				// marginBottom: '50px',
				border: '8px solid green', // Medium thick grey border
				// minWidth: '100px',
				// minHeight: '100px',
				width: 'auto',
				height: 'auto',
				// top: coords ? coords.y : 0,
				// left: coords ? coords.x : 0,
			}}
		>
			{parentOpen && (
				<AnimatePresence>
					<motion.div
						style={
							{
								// position: 'absolute',
								// height: '100%',
								// width: '100%',
								// zIndex: 0,
								// display: 'flex',
								// flexDirection: 'column',
								// alignItems: 'center',
								// justifyContent: 'center',
							}
						}
						initial={{ opacity: 0, x: -20 }}
						animate={{ opacity: 1, x: 0 }}
						exit={{ opacity: 0, x: -20 }}
						transition={{ duration: 0.5 }}
					>
						{getFileIconText()}
					</motion.div>
				</AnimatePresence>
			)}

			{/* Folder Contents */}

			<AnimatePresence>
				{isOpen && (
					<motion.div
						style={{
							border: 'solid grey',
							// borderRadius: '8px',
							// cursor: 'pointer',
							// position: 'fixed',
							// left: '200px',
							// marginTop: '50px',
							// marginBottom: '50px',
							// padding: '30px', // Add padding to encompass the bullets
							// width: 'fit-content', // Ensure the border adjusts to content width
						}}
						// initial={{ width: 0, opacity: 0 }}
						// animate={{ width: 'auto', opacity: 1 }}
						// exit={{ width: 0, opacity: 0 }}
						// transition={{ duration: 0.5 }}
					>
						{/* Render the module component */}
						{React.createElement(module)}
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);


}
