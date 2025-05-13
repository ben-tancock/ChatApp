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
				{/* <MotionComponent>
					<MessingAround />
					<Micro1Problem />
				</MotionComponent> */}

				{/* <FileStructure></FileStructure> */}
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
            coords={{x:300, y:300}}
            key="top"
            isFirst={true}
          ></Folder>
        </div>
				{/* <MessingAround></MessingAround>
				<Micro1Problem></Micro1Problem> */}

				{/* <Image
          className={styles.logo}
          src="/next.svg"
          alt="Next.js logo"
          width={180}
          height={38}
          priority
        />
        <ol>
          <li>
            Get started by editing <code>src/app/page.tsx</code>.
          </li>
          <li>Save and see your changes instantly.</li>
        </ol>

        <div className={styles.ctas}>
          <a
            className={styles.primary}
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className={styles.logo}
              src="/vercel.svg"
              alt="Vercel logomark"
              width={20}
              height={20}
            />
            Deploy now
          </a>
          <a
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.secondary}
          >
            Read our docs
          </a>
        </div> */}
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
