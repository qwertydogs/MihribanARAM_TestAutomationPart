const { test, expect } = require('@playwright/test');

test('Insider Careers: Filter QA jobs and verify details', async ({ page, context }) => {
    
    await page.goto('https://useinsider.com/careers/quality-assurance/', { waitUntil: 'domcontentloaded' });

   
    const acceptCookies = page.locator('#wt-cli-accept-all-btn');
    if (await acceptCookies.isVisible()) {
        await acceptCookies.click();
    }

    const seeAllJobsBtn = page.getByRole('link', { name: /See all QA jobs/i });
    
   
    await seeAllJobsBtn.scrollIntoViewIfNeeded();
    await expect(seeAllJobsBtn).toBeVisible({ timeout: 15000 });
    await seeAllJobsBtn.click();

    
    await page.locator('#select2-filter-by-location-container').click();
    
    await page.locator('li.select2-results__option', { hasText: 'Istanbul, Turkey' }).click();

   
    await page.locator('#select2-filter-by-department-container').click();
    await page.locator('li.select2-results__option', { hasText: 'Quality Assurance' }).click();

  
    const jobList = page.locator('#jobs-list');
    await expect(jobList).toBeVisible();
    

    const firstJob = page.locator('.position-list-item').first();
    await expect(firstJob).toContainText('Quality Assurance');
    await expect(firstJob).toContainText('Istanbul, Turkey');

   
    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        firstJob.getByText('View Role').click()
    ]);

    await expect(newPage).toHaveURL(/.*lever.co.*/);
});