import { motion, AnimatePresence } from 'framer-motion';
import { FaFolder } from 'react-icons/fa';
import { ReactNode, useState } from 'react';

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

type Coords = {x: number, y: number}

interface FolderProps {
	name: string; // Folder name
	sizeOverride?: number; // can override original icon size
	coords: Coords;
	children?: ReactNode; // Contents of the folder (files or subfolders)
	parent?: ReactNode;
}

// visibility depends on if its parent is clicked
export default function Folder({name, sizeOverride, coords, children}: FolderProps) {
	const [isOpen, setIsOpen] = useState(false);

	const toggleFolder = () => {
		setIsOpen((openState) => !openState)
	}
	return (
		<div style={{ display: 'flex', alignItems: 'center' }}>
			<AnimatePresence>
				<motion.div
					style={{
						// display: 'flex',
						// alignItems: 'center',
						// cursor: 'pointer',
						// marginRight: '10px',
						position: 'absolute',
						top: `${coords.y}px`,
						left: `${coords.x}px`,
						transform: 'translate(-50%, -50%)', // Center the child folder
					}}
					onClick={toggleFolder}
				>
					<FaFolder size={sizeOverride ? sizeOverride : 30}></FaFolder>
				</motion.div>
			</AnimatePresence>

			{/* Folder Contents */}
			<AnimatePresence>
				{isOpen && (
					<motion.div
						style={{
							display: 'flex',
							alignItems: 'center',
							overflow: 'hidden', // Prevent content from overflowing during animation
							whiteSpace: 'nowrap', // Prevent wrapping of content
						}}
						initial={{ width: 0, opacity: 0 }}
						animate={{ width: 'auto', opacity: 1 }}
						exit={{ width: 0, opacity: 0 }}
						transition={{ duration: 0.5 }}
					>
						{children}
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
}
