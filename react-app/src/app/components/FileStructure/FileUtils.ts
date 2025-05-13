	
	



// maybe instead return folder params?
// we lose the full filename here, by removing the extension (.tsx) we lose
// the ability to differentiate between folder and file
export function getFolderParams(dirArray: string[]){
		// console.log("TEST GET FOLDER PARAMS");
		// console.log("stuff: " + dirArray);
		return dirArray.map((dir: string, index) => {
			// console.log("dir:" + dir);
			const pathParts = dir.split('/'); // Split the path to detect folders
			// const ext = pathParts[pathParts.length - 1];

			// name should be whatever in the filepath comes after Folder/
			// console.log("pathParts:" + pathParts);
			const name = pathParts[pathParts.length - 1]; // Extract file or folder name
			// console.log("KEY: " + name + "" + index);

			return {
				name:name,
				dir: dir,
				key:name+index
				// coords:calculateCoordinates(100, 60, 315, dirArray.length, index, parentCoords)
			}
				
	});
}