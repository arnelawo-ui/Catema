import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SCREENSHOT_DIR = path.join(__dirname, 'screenshots');

// Ensure screenshots directory exists
if (!fs.existsSync(SCREENSHOT_DIR)) {
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

// Get URL and label from command line args
const url = process.argv[2] || 'http://localhost:3000';
const label = process.argv[3] || '';

// Generate filename
let counter = 1;
let filename;
do {
    filename = label 
        ? `screenshot-${counter}-${label}.png`
        : `screenshot-${counter}.png`;
    counter++;
} while (fs.existsSync(path.join(SCREENSHOT_DIR, filename)));

(async () => {
    try {
        console.log(`Taking screenshot of ${url}...`);
        const browser = await puppeteer.launch({
            headless: true,
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });

        const page = await browser.newPage();
        
        // Set viewport for consistent sizing
        await page.setViewport({
            width: 1366,
            height: 768,
            deviceScaleFactor: 1,
        });

        await page.goto(url, { waitUntil: 'networkidle2' });

        // Get full page height
        const fullHeight = await page.evaluate(() => {
            return Math.max(
                document.documentElement.scrollHeight,
                document.body.scrollHeight
            );
        });

        // Take full page screenshot
        await page.screenshot({
            path: path.join(SCREENSHOT_DIR, filename),
            fullPage: true
        });

        console.log(`✓ Screenshot saved: ${filename}`);
        console.log(`  Location: ${path.join(SCREENSHOT_DIR, filename)}`);
        
        await browser.close();
    } catch (error) {
        console.error('Error taking screenshot:', error);
        process.exit(1);
    }
})();
