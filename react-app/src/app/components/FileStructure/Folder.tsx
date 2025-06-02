import { motion, AnimatePresence } from 'framer-motion';
import { FaFolder } from 'react-icons/fa';
import { ReactNode, useState } from 'react';
import { getDirectories } from '@/hooks/directoryHook';
import { getFolderParams } from './FileUtils';
import File from './File';
import { relative } from 'path';
import React from 'react';

// import { useCamera } from '@/app/components/CameraContext'
import { useCameraContext } from '../CameraContext/CameraContext';



type Coords = {x: number, y: number}

interface FolderProps {
	name: string; // Folder name
	key: string;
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
				style={{
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					maxWidth: '100px',
					minWidth: '100px'
				}}
			>
				<FaFolder
					size={55}
					onClick={(e) => {
						toggleFolder();
						e.stopPropagation();
					}}
					style={{ cursor: 'pointer' }}
				></FaFolder>
				<p style={{ fontSize: '1.1em', textAlign: 'center', margin: 0 }}>
					{name.length === 0 ? 'Folder' : name}
				</p>
			</div>
		);
	};

	// console.log('FOLDERPARAMS: ' + JSON.stringify(folderParams));
	const getFolderContents = () =>
		folderParams.map((file, index) => {
			// console.log("TEST FOLDER PARAMS MAP!!!");
			const radius = 2; // Radius of the semi-circle

			// this makes sure the angle ends at π/2 because the +1 makes it so that angleStep will never be > π/2
			// if folderParams == 0 nothing displays...
			// if it has 1, angleStep = π/2, anything else it's < π/2
			const angleStep = Math.PI / (folderParams.length + 1); // Divide the semi-circle into equal parts

			const angle = -Math.PI / 2 + angleStep * (index + 1); // Start from -π/2 (top) and go to π/2 (bottom)
			const newCoords = {
				x: coords
					? coords.x + radius * Math.cos(angle)
					: radius * Math.cos(angle),
				y: coords
					? coords.y + radius * Math.sin(angle)
					: radius * Math.sin(angle),
			};

			if (!file.name.endsWith('.tsx')) {
				return (
					<Folder
						name={file.name}
						key={file.dir}
						directory={file.dir}
						coords={newCoords}
						parentOpen={isOpen !== undefined ? isOpen : false}
						onMoveDiv={onMoveDiv}
					/>
				);
			} else {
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
								key={file.dir}
								module={exported.default}
								coords={newCoords}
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

	const initPosition = isFirst ? 'absolute' : 'relative';

	const [isOpen, setIsOpen] = useState(false);

	// const { panTo } = useCameraContext();
	const toggleFolder = () => {
		console.log('TEST TOGGLE FOLDER');
		setIsOpen((openState) => !openState);
		if(coords){
			onMoveDiv?.(coords.x, coords.y);
		}
	};

	return (
		<div
			style={{
				display: 'flex',
			}}
		>
			<div
				style={{
					position: 'static', // Parent folder is the positioning context
					// display: 'inline-block', // Prevent the parent folder from stretching
					// margin: '10px',
					// marginBottom: '50px',
					border: isFirst ? '10px solid red' : '8px solid green', // Medium thick grey border
					// height: '100px',
					// width: '100px',
					// display:
					// 	'flex' /* or flex/inline-block/grid, depending on your layout */,
					// flexDirection: 'row',
					// alignItems: 'flex-start',
					// width:'auto',    /* expands to fit content unless constrained */
					// height:'auto',   /* expands to fit content unless constrained */
					// overflow: 'visible' /* ensures content isn't clipped */,
					// top: coords ? coords.y : 0,
					// left: coords ? coords.x : 0,
					// minWidth: '100px',
					// minHeight: '100px',
					width: 'auto',
					height: 'auto',
					// transform: `translate(${coords ? coords.x : 0}px, ${
					// 	coords ? coords.y : 0
					// }px)`,
				}}
			>
				{(parentOpen || isFirst) && getFolderIconText()}
			</div>
			<div>
				<AnimatePresence>
					{(parentOpen || isFirst) && (
						<motion.div
							// key={key}
							style={{
								position: 'relative',
								// height: '100%',
								// width: '100%',
								border: '7px solid grey',

								// maxWidth: '100px',
								// zIndex: 0,
								// display: 'flex',
								// flexDirection: 'column',
								// alignItems: 'flex-start',
								// justifyContent: 'flex-start',
								// alignItems: 'center',
								// justifyContent: 'center',
							}}
							// initial={{ opacity: 0, x: -20 }}
							// animate={{ opacity: 1, x: 0 }}
							// exit={{ opacity: 0, x: -20 }}
							// transition={{ duration: 0.5 }}
						>
							{/* folder icon and text  */}
							{/* {getFolderIconText()} */}
							{getFolderContents()}
						</motion.div>
					)}
				</AnimatePresence>
			</div>
		</div>
	);
}
