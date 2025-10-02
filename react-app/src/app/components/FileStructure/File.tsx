import { motion, AnimatePresence } from 'framer-motion';
import { FaFileAlt, FaFolder } from 'react-icons/fa';
import React, { ReactNode, useState, lazy } from 'react';
import { useDirectories } from '@/hooks/directoryHook';
import { folderMotionProps } from '@/app/animations';
import customStyles from '@/app/custom.module.css';
import { exit } from 'process';
import { div } from 'motion/react-client';

import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';

import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';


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
	const { directories, loadingDirs, errorDirs } = useDirectories(name);

	return (
		<div>
			<AnimatePresence mode="wait">
				<motion.div
					style={{
						display: 'flex',
					}}
					layout="position"
					{...folderMotionProps}
				>
					<div
						style={{
							position: 'static',
							display: 'flex',
							flexDirection: 'column',
							alignItems: 'center',
							justifyContent: 'center',
							border: '8px solid transparent',
							width: 'auto',
						}}
					>
						{parentOpen && getFileIconText()}
					</div>
				</motion.div>
			</AnimatePresence>

			<AnimatePresence mode="wait">
				{isOpen && (
					<motion.div
						key="file-contents"
						initial={{ opacity: 0, x: -40 }}
						animate={{ opacity: 1, x: 0 }}
						exit={{ opacity: 0, x: -40 }}
						transition={{ duration: 0.3 }}
						style={{
							position: 'fixed',
							left: 0,
							top: 0,
							minWidth: '25vw',
							height: '100vh',
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							zIndex: 1300,
						}}
					>
						<Paper
							elevation={6}
							sx={{
								width: '100%',
								minHeight: '60vh',
								borderRadius: 3,
								p: 4,
								boxShadow: 6,
								display: 'flex',
								flexDirection: 'column',
								alignItems: 'center',
								justifyContent: 'center',
								background: '#fff',
								position: 'relative',
								marginLeft: '5vh'
							}}
						>
							{/* Render the module component */}
							{module ? React.createElement(module) : null}

							<IconButton
								aria-label="close"
								onClick={() => setIsOpen(false)}
								sx={{
									position: 'absolute',
									top: 12,
									right: 12,
									color: (theme) => theme.palette.grey[500],
								}}
								size="large"
							>
								<CloseIcon />
							</IconButton>
						</Paper>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
}
