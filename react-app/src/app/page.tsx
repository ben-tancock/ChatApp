'use client';
import Image from 'next/image';
import styles from './page.module.css';
import Folder from './components/FileStructure/Folder';
import { useEffect, useState } from 'react';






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

  return (
		<div className={styles.page}>
			<main className={styles.main} style={{ width: '100vh', height: '100vh' }}>
		
        <div
          style={{
            width: '100vh',
            height: '100vh',
            // border: '10px solid black',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Folder
            name=""
            coords={{x:1000, y:400}}
            key="top"
            isFirst={true}
          ></Folder>
        </div>
			
			</main>
			{/* <footer className={styles.footer}>
        <a
          href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/file.svg"
            alt="File icon"
            width={16}
            height={16}
          />
          Learn
        </a>
        <a
          href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/window.svg"
            alt="Window icon"
            width={16}
            height={16}
          />
          Examples
        </a>
        <a
          href="https://nextjs.org?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/globe.svg"
            alt="Globe icon"
            width={16}
            height={16}
          />
          Go to nextjs.org →
        </a>
      </footer> */}
		</div>
	);
}
