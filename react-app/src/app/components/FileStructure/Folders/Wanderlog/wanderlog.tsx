export default function wanderlog() {
  return (
		<div>
			<p>
				Async/Await programming exercise... Async makes a function return a
				promise Await makes a function wait for a promise
			</p>
			<div>
				<br />
				📄 Exercise Prompt: Background: You are tasked with developing a small
				part of an API for a task management system. One of the features
				required is to generate a summary report of tasks for a given user.
				Task: Write a function generateTaskSummary(tasks) that accepts an array
				of task objects. Each task object looks like this: <br /><br /><br />

				
					title: string,
					completed: boolean,
					dueDate: string // in ISO format, e.g., &quot;2025-06-30&quot; <br />


					The function should return an object summarizing the tasks like this:

					totalTasks: number,<br />
					completedTasks: number,<br />
					overdueTasks: number, // tasks with dueDate before **today** and not completed
			</div>

			<div>
			Requirements:

			Use asynchronous code in your solution (e.g., simulate fetching tasks with a Promise or async/await).

			You can mock the fetching of tasks data with a setTimeout() or Promise.resolve() to simulate delay.

			Include input validation for the array.

			Bonus:

			Include unit tests for the function (using a simple testing approach, no libraries required).


			⏱️ Estimated Time to Complete: 20-30 minutes.
			🖥️ Expected Output Example:

			totalTasks: 5,
			completedTasks: 3,
			overdueTasks: 1

			</div>
		</div>
	);
};

type Task = {
	title: string,
	completed: boolean,
	dueDate: string
};

type ReturnObj = {
	totalTasks: number,
	completedTasks: number,
	overdueTasks: number
}

const myTaskArr: Task[] = [{title: "testTask", completed: false, dueDate: '2025-06-30'}];

function generateTaskSummary(taskArr: Task[]) : ReturnObj{
	const summary: ReturnObj = {
		totalTasks: 0,
		completedTasks: 0,
		overdueTasks: 0
	};


	let summaryTotalTasks = 0;
	let summaryCompletedTasks = 0;
	let summaryOverdueTasks = 0;

	taskArr.forEach((e) => {
		summaryTotalTasks++;
		if(e.completed){summaryCompletedTasks++;}

		// Parse dueDate as local date to avoid timezone issues
		const [year, month, day] = e.dueDate.split('-').map(Number);
		const dueDate = new Date(year, month - 1, day);
		const today = new Date();
		console.log("duedate: " + dueDate);
		console.log("today: " + today);
		// Set time to 00:00:00 for accurate date-only comparison
		dueDate.setHours(0, 0, 0, 0);
		today.setHours(0, 0, 0, 0);
		if (!e.completed && dueDate < today) {
			summaryOverdueTasks++;
		}
	});

	summary.totalTasks = summaryTotalTasks;
	summary.completedTasks = summaryCompletedTasks;
	summary.overdueTasks = summaryOverdueTasks;
	return summary;
}

generateTaskSummary(myTaskArr);








// it wasn't obvious how to implement async/await in chatgpt example...
// here's some stuff from a youtube vid:

function walkDog(){
	return new Promise((resole, reject) => {

	})
}

async function walkDog2(){
	
}