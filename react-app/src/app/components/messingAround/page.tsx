import Counter from '@/app/Counter';
import React from 'react';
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

export default function MessingAround() {
  return (
		<div>
			<NameList></NameList>
			<Counter></Counter>
			<Counter></Counter>
			<Counter></Counter>
			<Counter></Counter>
		</div>
	);
};

