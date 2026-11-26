// Opens each live demo in a headless browser so the free hosts do not put it to sleep.
// A sleeping Streamlit app shows a "get this app back up" button: it is clicked when present.
const { chromium } = require('playwright');

const demos = [
	'https://retail-data-analysis.streamlit.app/',
	'https://getaround-pricing.streamlit.app/',
	'https://cnoret-fraud-monitor.streamlit.app/',
	'https://nyt-business-sentiment.streamlit.app/',
	'https://hexa-watt.streamlit.app/',
	'https://next-chapter.streamlit.app/',
	'https://cnoret-sms-spam-detector.hf.space/'
];

(async () => {
	const browser = await chromium.launch();
	let failures = 0;

	await Promise.all(demos.map(async (url) => {
		const page = await browser.newPage();
		try {
			await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
			await page.waitForTimeout(8000);
			const wake = page.getByRole('button', { name: /get this app back up/i });
			if (await wake.count()) {
				await wake.click();
				console.log(`${url}: was asleep, waking it up`);
				await page.waitForTimeout(90000);
			} else {
				await page.waitForTimeout(20000);
				console.log(`${url}: awake`);
			}
		} catch (e) {
			failures++;
			console.log(`${url}: ${e.message}`);
		} finally {
			await page.close();
		}
	}));

	await browser.close();
	if (failures) process.exit(1);
})();
