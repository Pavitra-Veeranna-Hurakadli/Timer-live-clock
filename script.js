
(() => {
	const timeEl = document.getElementById('time');
	const dateEl = document.getElementById('date');
	const toggleBtn = document.getElementById('toggleFormat');

	let use24Hour = true;

	function pad(n) {
		return n.toString().padStart(2, '0');
	}

	function updateClock() {
		const now = new Date();
		let hours = now.getHours();
		const minutes = now.getMinutes();
		const seconds = now.getSeconds();

		let ampm = '';
		if (!use24Hour) {
			ampm = hours >= 12 ? ' PM' : ' AM';
			hours = hours % 12 || 12; 
		}

		const timeStr = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}${ampm}`;
		timeEl.textContent = timeStr;

		const dateStr = now.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
		dateEl.textContent = dateStr;
	}

	
	updateClock();
	setInterval(updateClock, 1000);

	
	toggleBtn.addEventListener('click', () => {
		use24Hour = !use24Hour;
		toggleBtn.textContent = use24Hour ? 'Toggle 12/24' : 'Toggle 12/24';
		updateClock();
	});
})();
