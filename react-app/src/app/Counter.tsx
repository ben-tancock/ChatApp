'use client'

import { useState } from "react"

export default function Counter(){
	const [count, setCount] = useState(0);

	function addOne() {
		setCount(count + 1);
	}

	return (
		<div className="Counter">
			<button onClick={addOne}>
				{count}</button>
		</div>);
}