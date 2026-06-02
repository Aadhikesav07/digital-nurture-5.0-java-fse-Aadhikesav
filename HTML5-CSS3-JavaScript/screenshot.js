const fs = require('fs');
const path = require('path');
const puppeteer = require(path.join(__dirname, '..', 'Bootstrap-5', 'node_modules', 'puppeteer'));

const projectRoot = __dirname;
const defaultViewport = { width: 1440, height: 1800 };

function pause(milliseconds) {
    return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function toFileUrl(filePath) {
    return `file:///${filePath.replace(/\\/g, '/')}`;
}

function locateBrowserExecutable() {
    const customPath = process.env.PUPPETEER_EXECUTABLE_PATH;
    if (customPath && fs.existsSync(customPath)) {
        return customPath;
    }

    const browserCandidates = [
        'C:\Users\USER\AppData\Local\Google\Chrome\Application\chrome.exe',
        'C:\Program Files\Google\Chrome\Application\chrome.exe',
        'C:\Program Files (x86)\Google\Chrome\Application\chrome.exe',
        'C:\Users\USER\AppData\Local\Microsoft\Edge\Application\msedge.exe',
        'C:\Program Files\Microsoft\Edge\Application\msedge.exe',
        'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
    ];

    return browserCandidates.find((candidate) => fs.existsSync(candidate));
}

async function clickIfPresent(page, selector) {
    const element = await page.$(selector);
    if (!element) {
        return false;
    }
    await element.click();
    return true;
}

async function typeIfPresent(page, selector, value) {
    const element = await page.$(selector);
    if (!element) {
        return false;
    }
    await element.click({ clickCount: 3 });
    await element.type(value);
    return true;
}

async function selectIfPresent(page, selector, value) {
    const element = await page.$(selector);
    if (!element) {
        return false;
    }
    await page.select(selector, value);
    return true;
}

async function waitForText(page, selector, text, timeout = 15000) {
    await page.waitForFunction(
        ({ selectorValue, textValue }) => {
            const element = document.querySelector(selectorValue);
            return element && element.textContent && element.textContent.includes(textValue);
        },
        { timeout },
        { selectorValue: selector, textValue: text }
    );
}

async function interactWithHomePage(page) {
    try {
        await waitForText(page, '#announcementHeadingLabel', 'Latest Announcements', 30000);
    } catch (error) {
        console.log('Announcement wait timed out, continuing with page capture.');
    }

    try {
        await page.waitForFunction(
            () => document.querySelectorAll('#eventGrid .event-tile').length >= 3,
            { timeout: 30000 }
        );
    } catch (error) {
        console.log('Event card wait timed out, continuing with page capture.');
    }

    const firstGalleryImage = await page.$('.gallery-shot');
    if (firstGalleryImage) {
        await firstGalleryImage.click({ clickCount: 2 });
    }

    const firstRegisterButton = await page.$('#eventGrid button[data-action="register"]');
    if (firstRegisterButton) {
        await firstRegisterButton.click();
        await pause(350);
    }

    await typeIfPresent(page, '#eventLookup', 'Tech');
    await pause(250);

    await selectIfPresent(page, '#eventCategory', 'workshop');
    await pause(250);

    await typeIfPresent(page, 'input[name="fullName"]', 'Asha Kumar');
    await typeIfPresent(page, 'input[name="userEmail"]', 'asha@example.com');
    await typeIfPresent(page, '#phoneInput', '9876543210');
    await typeIfPresent(page, 'input[name="attendDate"]', '2026-07-20');
    await selectIfPresent(page, '#selectedEvent', 'workshop');
    await typeIfPresent(page, '#messageInput', 'Looking forward to the music fest');
    await pause(250);

    await clickIfPresent(page, '#submitRegistration');
    try {
        await waitForText(page, '#submissionNote', 'Success id:', 60000);
    } catch (error) {
        console.log('Form success wait timed out, continuing with page capture.');
    }
    await pause(500);

    const videoStarted = await page.$eval('#portalVideo', async (video) => {
        try {
            video.muted = true;
            await video.play();
            return true;
        } catch (error) {
            return false;
        }
    }).catch(() => false);

    if (!videoStarted) {
        console.log('Video did not start, continuing with page capture.');
    }

    await pause(4000);
}

async function capturePage(page, htmlFile, screenshotFile, viewport = defaultViewport) {
    await page.setViewport(viewport);
    await page.goto(toFileUrl(path.join(projectRoot, htmlFile)), { waitUntil: 'networkidle2', timeout: 60000 });
    await pause(500);

    if (htmlFile === 'index.html') {
        await interactWithHomePage(page);
    }

    await page.screenshot({
        path: path.join(projectRoot, screenshotFile),
        fullPage: true
    });
    console.log(`Saved screenshot: ${path.join(projectRoot, screenshotFile)}`);
}

async function main() {
    const browser = await puppeteer.launch({
        headless: 'new',
        executablePath: locateBrowserExecutable(),
        args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu']
    });

    const page = await browser.newPage();
    page.setDefaultNavigationTimeout(60000);
    page.on('dialog', async (dialog) => {
        await dialog.accept();
    });

    await capturePage(page, 'index.html', 'index-screenshot.png');
    await capturePage(page, 'help.html', 'help-screenshot.png', { width: 900, height: 700 });

    await browser.close();
    console.log('All interactive screenshots completed.');
}

main().catch((error) => {
    console.error(error);
    process.exit(1);
});
