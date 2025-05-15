'use client';
import { createContext, useContext, useState } from "react"


type CameraContextType = {
	camera: { x: number; y: number };

	// should this be React.Dispatch<React.SetStateAction<string>> ?
	// e.g. panTo: React.Dispatch<React.SetStateAction<string>>;
	panTo: (target: { x: number; y: number }) => void;
};

type CameraContextProviderProps = {
	children: React.ReactNode;
}

export const CameraContext = createContext<CameraContextType | null>(null);

// custom hook for consuming camera context
export function useCameraContext(){
	const context = useContext(CameraContext);
	if (!context) throw new Error('useCameraContext must be used within CameraProvider');
	
	return context;
};


export default function CameraContextProvider({ children } : CameraContextProviderProps) {
	const [camera, setCamera] = useState({x: 0, y: 0});

	function panTo(target: {x: number, y: number}){
		setCamera(target);
	}

	//
  return (
		<CameraContext.Provider value={{ camera, panTo }}>
			{children}
		</CameraContext.Provider>
	);
}

