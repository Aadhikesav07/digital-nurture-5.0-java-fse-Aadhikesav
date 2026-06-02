const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');

const projectRoot = __dirname;
const fallbackViewport = { width: 1280, height: 1024 };

function pause(milliseconds) {
    return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function toFileUrl(filePath) {
    return `file:///${filePath.replace(/\\/g, '/')}`;
}

function findBrowserExecutable() {
    const configuredPath = process.env.PUPPETEER_EXECUTABLE_PATH;
    if (configuredPath && fs.existsSync(configuredPath)) {
        return configuredPath;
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

async function addActiveClass(page, selector) {
    await page.evaluate((selectorValue) => {
        const element = document.querySelector(selectorValue);
        if (element) {
            element.classList.add('active');
        }
    }, selector);
}

async function preventFormSubmit(page) {
    await page.evaluate(() => {
        document.querySelectorAll('form').forEach((formElement) => {
            formElement.addEventListener('submit', (event) => event.preventDefault(), { once: true });
        });
    });
}

async function activateNavGroup(page, listSelector, index) {
    await page.evaluate(({ listSelectorValue, activeIndex }) => {
        const items = [...document.querySelectorAll(`${listSelectorValue} .nav-link`)];
        items.forEach((item, itemIndex) => {
            const active = itemIndex === activeIndex;
            item.classList.toggle('active', active);
            if (active) {
                item.setAttribute('aria-current', 'page');
            } else {
                item.removeAttribute('aria-current');
            }
        });
    }, { listSelectorValue: listSelector, activeIndex: index });
}

async function clickNavItem(page, listSelector, index) {
    await page.evaluate(({ listSelectorValue, activeIndex }) => {
        const items = [...document.querySelectorAll(`${listSelectorValue} .nav-link`)];
        if (items[activeIndex]) {
            items[activeIndex].click();
        }
    }, { listSelectorValue: listSelector, activeIndex: index });
}

function viewportForFile(fileName) {
    switch (fileName) {
        case '06-1-navbar.html':
        case '10-1-navbar.html':
            return { width: 390, height: 860 };
        default:
            return fallbackViewport;
    }
}

async function interactWithPage(page, fileName) {
    switch (fileName) {
        case '01-1-cdn.html':
            if (await clickIfPresent(page, 'button.btn.btn-primary')) {
                await addActiveClass(page, 'button.btn.btn-primary');
            }
            break;
        case '01-2-local.html':
            if (await clickIfPresent(page, 'button.btn.btn-success')) {
                await addActiveClass(page, 'button.btn.btn-success');
            }
            break;
        case '02-2-bundle.html':
            if (await clickIfPresent(page, 'button[data-bs-target="#demoModal"]')) {
                await page.waitForFunction(() => document.querySelector('#demoModal')?.classList.contains('show'), { timeout: 10000 });
            }
            break;
        case '06-1-navbar.html':
        case '14-2-sidebar.html':
            await pause(250);
            break;
        case '06-2-card.html':
        case '09-1-contextual.html':
        case '13-2-gradient.html':
        case '14-1-display.html':
        case '15-2-shadows.html':
            if (await clickIfPresent(page, 'button.btn.btn-primary')) {
                await addActiveClass(page, 'button.btn.btn-primary');
            }
            break;
        case '08-1-register.html':
            await preventFormSubmit(page);
            await typeIfPresent(page, '#username', 'johndoe');
            await typeIfPresent(page, '#email', 'john@example.com');
            await selectIfPresent(page, '#eventSelect', 'ai');
            await clickIfPresent(page, '#termsCheck');
            await clickIfPresent(page, 'button[type="submit"]');
            break;
        case '08-2-floating.html':
            await preventFormSubmit(page);
            await typeIfPresent(page, '#floatingInput', 'user@example.com');
            await typeIfPresent(page, '#floatingPassword', 'Secret123!');
            await clickIfPresent(page, 'button[type="submit"]');
            break;
        case '09-2-groups.html':
            await clickIfPresent(page, 'label[for="btncheck1"]');
            await clickIfPresent(page, 'label[for="btncheck3"]');
            break;
        case '10-1-navbar.html':
            await clickIfPresent(page, 'button.navbar-toggler');
            await page.waitForFunction(() => document.querySelector('#navbarSupportedContent')?.classList.contains('show'), { timeout: 10000 });
            break;
        case '10-2-tabs.html':
            await clickNavItem(page, '.nav-tabs', 1);
            await activateNavGroup(page, '.nav-tabs', 1);
            await clickNavItem(page, '.nav-pills', 2);
            await activateNavGroup(page, '.nav-pills', 2);
            break;
        case '11-1-card.html':
            if (await clickIfPresent(page, 'a.btn.btn-primary')) {
                await addActiveClass(page, 'a.btn.btn-primary');
            }
            break;
        case '12-2-pricing.html':
            if (await clickIfPresent(page, '.card .btn.btn-primary')) {
                await addActiveClass(page, '.card .btn.btn-primary');
            }
            break;
        case '16-1-fixed.html':
            await page.evaluate(() => window.scrollTo(0, 700));
            await pause(250);
            break;
        case '17-1-social.html':
            if (await clickIfPresent(page, 'footer a.text-secondary')) {
                await page.evaluate(() => {
                    const link = document.querySelector('footer a');
                    if (link) {
                        link.classList.remove('text-secondary');
                        link.classList.add('text-primary');
                    }
                });
            }
            break;
        case '17-2-icons.html':
            if (await clickIfPresent(page, 'button.btn.btn-outline-primary')) {
                await addActiveClass(page, 'button.btn.btn-outline-primary');
            }
            break;
        case '18-1-modal.html':
            if (await clickIfPresent(page, 'button[data-bs-target="#exampleModal"]')) {
                await page.waitForFunction(() => document.querySelector('#exampleModal')?.classList.contains('show'), { timeout: 10000 });
            }
            break;
        case '18-2-accordion.html':
            if (await clickIfPresent(page, 'button[data-bs-target="#collapseThree"]')) {
                await page.waitForFunction(() => document.querySelector('#collapseThree')?.classList.contains('show'), { timeout: 10000 });
            }
            break;
        default:
            break;
    }
}

async function takeScreenshots() {
    const browser = await puppeteer.launch({
        headless: 'new',
        executablePath: findBrowserExecutable(),
        args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu']
    });

    const page = await browser.newPage();
    page.setDefaultNavigationTimeout(60000);

    const exerciseFolders = fs.readdirSync(projectRoot, { withFileTypes: true })
        .filter((entry) => entry.isDirectory() && entry.name.startsWith('Exercise-'))
        .map((entry) => entry.name)
        .sort();

    for (const exerciseFolder of exerciseFolders) {
        const exercisePath = path.join(projectRoot, exerciseFolder);
        const htmlFiles = fs.readdirSync(exercisePath)
            .filter((fileName) => fileName.endsWith('.html'))
            .sort();

        for (const htmlFile of htmlFiles) {
            const fullPath = path.join(exercisePath, htmlFile);
            const screenshotPath = path.join(exercisePath, htmlFile.replace('.html', '-screenshot.png'));

            await page.setViewport(viewportForFile(htmlFile));
            await page.goto(toFileUrl(fullPath), { waitUntil: 'networkidle2', timeout: 60000 });
            await pause(300);
            await interactWithPage(page, htmlFile);
            await pause(300);
            await page.screenshot({ path: screenshotPath, fullPage: true });
            console.log(`Saved screenshot: ${screenshotPath}`);
        }
    }

    await browser.close();
    console.log('All interactive screenshots completed.');
}

takeScreenshots().catch((error) => {
    console.error(error);
    process.exit(1);
});
