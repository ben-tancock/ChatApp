import { motion, AnimatePresence } from 'framer-motion';
import { FaFolder } from 'react-icons/fa';
import { ReactNode, useState } from 'react';
import { getDirectories } from '@/hooks/directoryHook';
import { getFolderParams } from './FileUtils';
import File from './File';
import { relative } from 'path';
import React from 'react';



type Coords = {x: number, y: number}

interface FolderProps {
	name: string; // Folder name
	key: string;
	sizeOverride?: number; // can override original icon size
	coords?: Coords;
	children?: ReactNode; // Contents of the folder (files or subfolders)
	parent?: ReactNode;
	isFirst?: boolean;
	parentOpen?:boolean
}

// visibility depends on if its parent is clicked
export default function Folder({name, sizeOverride, coords, children, isFirst, parentOpen}: FolderProps) {
	

	const { directories, loadingDirs, errorDirs } = getDirectories(name);

	// console.log('directories:' + directories);
	const folderParams = getFolderParams(directories);
	// console.log("FOLDERPARAMS:", JSON.stringify(folderParams, null, 2));

	// importAll takes an array of objects that contain folder paramaters
	// a folder paramter object contains the name, key, and coords (where it will be relative to the parent folder)
	// we iterate through these folder params and generate folder objects or file objects depending on if it has an extension or not
	const importAll = (
		folderArr: {
			name: string;
			key: string;
			dir: string;
			// coords: { x: number; y: number };
		}[],
		requireContext: __WebpackModuleApi.RequireContext
	) =>
		folderArr.map((doc) => {
			// console.log('doc:' + doc.name);
			if (doc.name.endsWith('.tsx')) {
				try {
					// const module = requireContext(`./${doc.dir}`);
					const sanitizedDir = `./${doc.dir.replace(
						'src/app/components/FileStructure/Folders/',
						''
					)}`;
					const module = requireContext(sanitizedDir).default;
					return <File name={doc.name} key={doc.key} module={module}></File>;
				} catch (error) {
					console.error(`Failed to import module: ${doc.name}`, error);
					return null;
				}
			} else {
				return <Folder name={doc.name} key={doc.key} coords={{x:0, y:0}} ></Folder>;
			}
		});

	const getFolderIconText = () => {
		return (
			<div
				style={{
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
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
			const radius = 150; // Radius of the semi-circle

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

			// const newCoords =
			// 	folderParams.length == 1
			// 		? {
			// 				x: coords ? coords.x + 120 : 0,
			// 				y: coords ? coords.y : 0,
			// 		  }
			// 		: {
			// 				x: coords ? coords.x + 120 : 0,
			// 				y: coords ? coords.y + 100 * (index + 1) : 0,
			// 		  };

			if (!file.name.endsWith('.tsx')) {
				return (
					<Folder
						name={file.name}
						key={file.dir}
						coords={newCoords}
						parentOpen={isOpen !== undefined ? isOpen : false}
					/>
				);
			} else {
				const sanitizedDir = `.${file.dir.replace(
					'src/app/components/FileStructure',
					''
				)}`;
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
						fallback={<div>Loading...</div>}
						// key={file.key}
					>
						<LazyFile />
					</React.Suspense>
				);
			}
		});
	

	const initPosition = isFirst? 'absolute' : 'relative';

	const [isOpen, setIsOpen] = useState(false);

	const toggleFolder = () => {
		setIsOpen((openState) => !openState);
	};

	return (
		<div
			style={{
				position: isFirst ? 'fixed' : 'fixed', // Parent folder is the positioning context
				// display: 'inline-block', // Prevent the parent folder from stretching
				// margin: '10px',
				// marginBottom: '50px',
				border: isFirst ? '10px solid red' : '8px solid green', // Medium thick grey border
				height: isFirst ? '100px' : '100px',
				width: isFirst ? '100px' : '100px',
				top: coords ? coords.y*1.1 : 0,
				left: coords ? coords.x : 0,
			}}>
			<AnimatePresence>
			{(parentOpen || isFirst) && (
					<motion.div
						// key={key}
						style={{
							// position: 'absolute',
							height: '100%',
							width: '100%',
							border: '5px solid grey',
							// zIndex: 0,
							display: 'flex',
							flexDirection: 'column',
							alignItems: 'center',
							justifyContent: 'center',
						}}
						initial={{ opacity: 0, x: -20 }}
						animate={{ opacity: 1, x: 0 }}
						exit={{ opacity: 0, x: -20 }}
						transition={{ duration: 0.5 }}
					>

					{/* folder icon and text  */}
					{getFolderIconText()}


					{getFolderContents()}
					</motion.div>
			)}
			</AnimatePresence>
		</div>
	);
}
