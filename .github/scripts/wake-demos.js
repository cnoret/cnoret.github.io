// Opens each live demo in a headless browser so Streamlit Community Cloud does not put it to sleep.
// A sleeping app shows a "get this app back up" button: it is clicked, then the script waits
// until the app really renders. The run fails if any demo does not come back, so GitHub sends an email.
const { chromium } = require('playwright');

const demos = [
	'https://retail-data-analysis.streamlit.app/',
	'https://getaround-pricing.streamlit.app/',
	'https://cnoret-fraud-monitor.streamlit.app/',
	'https://nyt-business-sentiment.streamlit.app/',
	'https://hexa-watt.streamlit.app/',
	'https://next-chapter.streamlit.app/',
	'https://sms-spam-detector-cnoret.streamlit.app/'
];

const WAKE_TIMEOUT = 10 * 60 * 1000;

async function check(browser, url) {
	const page = await browser.newPage();
	try {
		await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });

		const wake = page.getByRole('button', { name: /get this app back up/i });
		const app = page.frameLocator('iframe[title="streamlitApp"]').locator('[data-testid="stApp"]');

		// Whichever shows up first: the sleeping screen or the running app.
		const state = await Promise.race([
			wake.waitFor({ timeout: 60000 }).then(() => 'asleep'),
			app.waitFor({ timeout: 60000 }).then(() => 'awake')
		]).catch(() => 'unknown');

		let status = 'awake';
		if (state === 'asleep') {
			await wake.click();
			status = 'woken up';
		} else if (state === 'unknown') {
			status = 'slow to load';
		}

		// The app counts as up only once its content renders inside the Streamlit frame.
		const content = page
			.frameLocator('iframe[title="streamlitApp"]')
			.locator('[data-testid="stMarkdownContainer"], [data-testid="stMainBlockContainer"] h1')
			.first();
		await content.waitFor({ timeout: WAKE_TIMEOUT });

		// Stay a little so the visit registers as real traffic.
		await page.waitForTimeout(20000);
		console.log(`OK   ${url}: ${status}`);
		return true;
	} catch (e) {
		console.log(`FAIL ${url}: ${e.message.split('\n')[0]}`);
		return false;
	} finally {
		await page.close();
	}
}

(async () => {
	const browser = await chromium.launch();
	const results = await Promise.all(demos.map((url) => check(browser, url)));
	await browser.close();

	const failures = results.filter((ok) => !ok).length;
	if (failures) {
		console.log(`${failures} demo(s) did not come back up`);
		process.exit(1);
	}
})();
