const { test, expect } = require('@playwright/test');

test('Insider home page loads and main blocks are visible', async ({ page }) => {
 
    await page.goto('https://insiderone.com/', { waitUntil: 'networkidle' });

 
    const cookieButton = page.locator('button:has-text("Accept"), #wt-cli-accept-all-btn').first();
    if (await cookieButton.isVisible()) {
        await cookieButton.click();
    }

    
    await expect(page).toHaveTitle(/Insider/i);

   
    const mainBlocks = [
        'nav',                  
        '.navbar-brand',        
        'section',              
        'footer'              
    ];

    for (const selector of mainBlocks) {
        const locator = page.locator(selector).first();
        await expect(locator).toBeVisible({ timeout: 10000 });
        console.log(`Verified block: ${selector}`);
    }

    console.log('Final URL after load:', page.url());
});