'use client';
import Image from 'next/image';
import styles from './page.module.css';
import Counter from './Counter';
import Micro1Problem from './micro1Problem/page';
import { useState } from 'react';

function NameList() {
  const [list, setList] = useState(['my', 'list', 'of', 'names']);
  const [name, setName] = useState('');

  const addToList = () => {
    // let newList = list;
    // newList.push(name);

    // react looks at old value and new value. if they're the same, it doesn't update, even if a setter is called
    // a re-render request needs to be enqued, so instead of in-place mutating the array, we need to create a new array inside the setter params
    // "..." = everything that's in list already, and then we added "name" at the end
    setList([...list, name]);
    setName('');
  };

  return (
    <div>
      <ul>
        {list.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      ></input>
      <button onClick={addToList}>Add Name</button>
    </div>
  );
}

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <p>
          You have 2 objects, a dataForm object and a validityTemplate object:
        </p>

        <p>dataForm object will look like:</p>

    

<pre>{`{
  username: 'testusername',
  password: 'invalid-pass',
  email: 'invalid-email'
}`}</pre>

        <p>Your validityTemplate will look something like:</p>

<pre>{`{
  username: [
    {min-length: 8},
    {required: "true"}
  ],
  password: [
    {min-length: 4},
    {max-length: 10},
    {pattern: <bunch of regex>}
  ],
  email: [
    {min-length: 4},
    {max-length: 10},
    {pattern: <bunch of regex>}
  ]
}`}</pre>

        <Counter></Counter>
        <Counter></Counter>
        <Counter></Counter>
        <Counter></Counter>

        <NameList></NameList>

        <Micro1Problem></Micro1Problem>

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
