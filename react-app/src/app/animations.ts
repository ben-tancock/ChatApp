export const folderMotionProps = {
	initial: { opacity: 0, x: -20 },
	animate: { opacity: 1, x: 0 },
	exit: { opacity: 0, x: -20 },
	transition: {
		duration: 0.5,
		// layout: { duration: 0.7, ease: 'easeInOut' }, // Customize layout animation here
	},
};