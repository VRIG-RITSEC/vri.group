// With scripts disabled the year links jump to the full archive.
const years = document.querySelector('.years');
const tabs = [...years.querySelectorAll('a')];
const panels = tabs.map(tab => document.getElementById(tab.hash.slice(1)));

function showYear() {
	const active = tabs.find(tab => tab.hash === location.hash) || tabs.at(-1);
	tabs.forEach((tab, i) => {
		tab.setAttribute('aria-selected', tab === active);
		tab.tabIndex = tab === active ? 0 : -1;
		panels[i].hidden = tab !== active;
	});
}

years.setAttribute('role', 'tablist');
tabs.forEach((tab, i) => {
	const panel = panels[i];
	tab.id = 'tab-' + panel.id;
	tab.setAttribute('role', 'tab');
	tab.setAttribute('aria-controls', panel.id);
	panel.setAttribute('role', 'tabpanel');
	panel.setAttribute('aria-labelledby', tab.id);
	tab.addEventListener('click', event => {
		if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
		event.preventDefault();
		if (location.hash !== tab.hash) history.pushState(null, '', tab.hash);
		showYear();
	});
	tab.addEventListener('keydown', event => {
		let next;
		switch (event.key) {
			case 'ArrowLeft': next = tabs.at(i - 1); break;
			case 'ArrowRight': next = tabs[(i + 1) % tabs.length]; break;
			case 'Home': next = tabs[0]; break;
			case 'End': next = tabs.at(-1); break;
			case ' ': next = tab; break;
			default: return;
		}
		event.preventDefault();
		next.focus();
		next.click();
	});
});
window.addEventListener('hashchange', showYear);
showYear();
