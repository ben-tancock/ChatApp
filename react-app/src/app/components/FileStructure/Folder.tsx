import { motion, AnimatePresence } from 'framer-motion';
import { FaFolder } from 'react-icons/fa';
import { ReactNode, useCallback, useState, useRef, useEffect } from 'react';
import { getDirectories } from '@/hooks/directoryHook';
import { getFolderParams } from './FileUtils';
import File from './File';



type Coords = {x: number, y: number}

interface FolderProps {
	name: string; // Folder name
	key: string;
	sizeOverride?: number; // can override original icon size
	coords?: Coords;
	children?: ReactNode; // Contents of the folder (files or subfolders)
	parent?: ReactNode;
}

// visibility depends on if its parent is clicked
export default function Folder({name, key, sizeOverride, children}: FolderProps) {
	

	const { directories, loadingDirs, errorDirs } = getDirectories(name);

	// console.log('directories:' + directories);
	const folderParams = getFolderParams(directories);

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
				return <Folder name={doc.name} key={doc.key} ></Folder>;
			}
		});

	// the directory for what's inside the folder... should be passed to the folder object as a parameter
	const files = importAll(
		folderParams,
		require.context('./Folders', true, /\.tsx$/)
	);

	// console.log('folderParams:', JSON.stringify(folderParams, null, 2));

	const [isOpen, setIsOpen] = useState(false);

	const toggleFolder = () => {
		setIsOpen((openState) => !openState);
	};


	const [childOffset, setChildOffset] = useState<Coords>({ x: 0, y: 0 });
	const folderRef = useRef<HTMLDivElement>(null); // Ref for the parent folder

	// Calculate the position of the parent folder
	const calculateChildOffset = useCallback(() => {
		if (folderRef.current) {
			const rect = folderRef.current.getBoundingClientRect();
			// Offset the child folder relative to the parent folder
			setChildOffset({ x: rect.x + 50, y: rect.y + 50 }); // Adjust the offset as needed
		}
	}, []);

	// Recalculate the position whenever the folder is opened
	useEffect(() => {
		if (isOpen) {
			calculateChildOffset();
		}
	}, [isOpen, calculateChildOffset]);

	return (
		<div>
			<AnimatePresence>
				<motion.div
					key={key}
					style={{
						position: 'relative',
						left: '100px',
						marginTop: '50px',
						marginBottom: '50px',
						// top: 200,
						// left: 200,
						// transform: 'translate(-50%, -50%)', // Center the folder
					}}
					>
					<FaFolder 
						size={sizeOverride ? sizeOverride : 30}
						onClick={(e) => {
							e.stopPropagation();
							toggleFolder();
						}}
						style={{cursor: 'pointer'}}
						>


					</FaFolder>
					<p style={{ fontSize: '.8em' }}>
						{name.length === 0 ? 'Folder' : name}
					</p>

					{isOpen && files}
				</motion.div>
			</AnimatePresence>
		</div>
	);
}
