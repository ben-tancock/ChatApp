'use client';
import Image from 'next/image';
import styles from './page.module.css';
import Folder from './components/FileStructure/Folder';
import { useContext, useEffect, useState } from 'react';
import CameraContextProvider, { useCameraContext } from './components/CameraContext/CameraContext';
import React from 'react';







export default function Home() {
  const [middleOfScreen, setMiddleOfScreen] = useState({ x: 0, y: 0 });
  useEffect(() => {
      if (typeof window !== 'undefined') {
        const updateMiddleOfScreen = () => {
          setMiddleOfScreen({
            x: window.innerWidth / 2,
            y: window.innerHeight / 2,
          });
        };
  
        updateMiddleOfScreen(); // Set initial value
        window.addEventListener('resize', updateMiddleOfScreen); // Update on resize
  
        return () => {
          window.removeEventListener('resize', updateMiddleOfScreen); // Cleanup
        };
      }
    }, []);

    // const { camera } = useCamera();
    // const context = useContext(CameraContext);
    // if(!context){
    //   throw new Error("asdfsadf");
    // }

    function CameraContent() {
      const {camera, panTo} = useCameraContext();
      return (
				<div className={styles.page} style={{border: '10px solid green',}}>
					<main
						className={styles.main}
						style={{
							width: '100%',
							height: '100%',
							border: '10px solid red',
						}}
					>
						<div
							style={{
								width: '100%',
								height: '100%',
								border: '10px solid black',
								display: 'flex',
								justifyContent: 'center',
								alignItems: 'center',
								transform: `translate(${-camera.x}px, ${-camera.y}px)`,
							}}
						>
							<Folder
								name=""
								directory=""
								coords={{ x: 850, y: 400 }}
								key="top"
								isFirst={true}
							></Folder>
						</div>
					</main>
				</div>
			);
  }

  return (
    <CameraContextProvider>
      <CameraContent/>
    </CameraContextProvider>
  )

    // var something = camera.x;
}
