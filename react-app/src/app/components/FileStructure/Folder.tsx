import { motion, AnimatePresence } from 'framer-motion';
import { FaFolder } from 'react-icons/fa';
import { ReactNode, useState } from 'react';
import { getDirectories } from '@/hooks/directoryHook';
import { getFolderParams } from './FileUtils';
import File from './File';
import { relative } from 'path';
import React from 'react';
import {folderMotionProps} from '@/app/animations';
import customStyles from '@/app/custom.module.css';

// import { useCamera } from '@/app/components/CameraContext'
// import { useCameraContext } from '../CameraContext/CameraContext';



type Coords = {x: number, y: number}

interface FolderProps {
	name: string; // Folder name
	// key: string;
	directory: string;
	sizeOverride?: number; // can override original icon size
	coords?: Coords;
	children?: ReactNode; // Contents of the folder (files or subfolders)
	parent?: ReactNode;
	isFirst?: boolean;
	parentOpen?: boolean;
	onMoveDiv?: (x: number, y: number) => void;
}

// visibility depends on if its parent is clicked
export default function Folder({
	name,
	directory,
	sizeOverride,
	coords,
	children,
	isFirst,
	parentOpen,
	onMoveDiv,
}: FolderProps) {
	const sanitizedFolderDir = directory
		? directory.replace('src/app/components/FileStructure/Folders/', '')
		: '';

	// need to pass getDirectories a path that contains everything after .../Folders/
	const { directories, loadingDirs, errorDirs } =
		getDirectories(sanitizedFolderDir);

	const folderParams = getFolderParams(directories);

	const getFolderIconText = () => {
		return (
			<div
				className={customStyles.fileorfolder}
				style={{
					position: 'static', // Parent folder is the positioning context
					border: isFirst ? '10px solid red' : '8px solid green', // Medium thick grey border
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					justifyContent: 'center',

					width: 'auto',
				}}
			>
				<FaFolder
					size={70}
					onClick={(e) => {
						toggleFolder();
						// e.stopPropagation();
					}}
					style={{ cursor: 'pointer' }}
				></FaFolder>
				<p className={customStyles.fileorfoldertext}>
					{name.length === 0 ? 'Folder' : name}
				</p>
			</div>
		);
	};

	const getFolderContents = () =>
		folderParams.map((file, index) => {

			if (!file.name.endsWith('.tsx')) {
				return (
					<Folder
						name={file.name}
						// key={file.dir}
						directory={file.dir}
						// coords={newCoords}
						parentOpen={isOpen !== undefined ? isOpen : false}
						// onMoveDiv={onMoveDiv}
					/>
				);
			} 
			else {
				const sanitizedDir = `.${file.dir.replace(
					'src/app/components/FileStructure',
					''
				)}`;
				console.log('SANITIZEDDIR: ' + sanitizedDir);
				const LazyFile = React.lazy(() =>
					import(`${sanitizedDir}`).then((exported) => ({
						default: () => (
							<File
								name={file.name}
								// key={file.dir}
								module={exported.default}
								// coords={newCoords}
								parentOpen={isOpen !== undefined ? isOpen : false}
							/>
						),
					}))
				);

				return (
					<React.Suspense
						key={file.key}
						fallback={<div>Loading...</div>}
						// key={file.key}
					>
						<LazyFile />
					</React.Suspense>
				);
			}
		});


	const [isOpen, setIsOpen] = useState(false);

	const toggleFolder = () => {
		console.log('TEST TOGGLE FOLDER');
		setIsOpen((openState) => !openState);
		// if(coords){
		// 	onMoveDiv?.(coords.x, coords.y);
		// }
	};

	

	return (
		<AnimatePresence >
			<motion.div
				style={{
					display: 'flex',
				}}
				layout="position"
				// {...folderMotionProps}
			>
				<div
					style={{
						position: 'static', // Parent folder is the positioning context
						border: isFirst ? '10px solid red' : '8px solid green', // Medium thick grey border
						display: 'flex',
						flexDirection: 'column',
						alignItems: 'center',
						justifyContent: 'center',

						width: 'auto',
					}}
				>
					{(parentOpen || isFirst) && getFolderIconText()}
				</div>

				{/* Folder Contents */}
				{(parentOpen || isFirst) && ( 
					<motion.div
						style={{
							// position: 'relative',
							border: '7px solid grey',
						}}
					>
						{/* folder icon and text  */}
						{/* {getFolderIconText()} */}
						{getFolderContents()}
					</motion.div>
				)}

			{/* {	(parentOpen || isFirst) && (
					<React.Suspense fallback={null}>
						<motion.div style={{ border: '7px solid grey' }}>
							{getFolderContents()}
						</motion.div>
					</React.Suspense>
				)} */}
				
			</motion.div>
		</AnimatePresence>
	);
}
