const {test,expect} = require('@playwright/test')

test('page task', async ({page}) =>{
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login')
    await page.locator('.login-wrapper-footer-text a').click();   
    
    //filling form
    await page.locator('#firstName').fill('csvaldo');
    await page.locator('#lastName').fill('conteiro');

    //checking error after didnt fill all of the required fields
    await page.locator('[type$="submit"]').click();
    await expect(page.locator('.invalid-feedback:has-text("Email is required")')).toBeVisible();

   // fillind the rest of the required fields
    await page.locator('[type$="email"]').fill('te@te.com');
    await page.locator('#userMobile').fill('1195555554');

    await page.locator('#userPassword').fill('Mon@1234');
    await page.locator('#confirmPassword').fill('Mon@1234');
    await page.locator('[type$="checkbox"]').click();

    await page.locator('.login-wrapper-footer-text a').click();

    await page.locator('[type$="email"]').fill('tun@tun.com');
    await page.locator('[type$="password"]').fill('Monte@2022');
    await page.locator('[type$="submit"]').click();

   // await page.waitForLoadState('networkidle') //wait for the page to load

    await page.locator('.card-body b').first().waitFor(); // first espera apenas pelo primeiro (podemos colcoar lest)
    const tittles = await page.locator('.card-body b').allTextContents(); // esse metodo nao espera automaticamente as cosias aparecere, por isso ele apresentam array vazio apos a consulta
    console.log('Respose:',tittles);
    //await page.pause();

 })



 test('UI controles task 2', async({page}) =>{
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

    const username = page.locator('#username');
    const password = page.locator('#password');
    const dropdown = page.locator('select.form-control');
    const documentLink = page.locator('[href*="documents-reques"]');

    await dropdown.selectOption('consult');
   

    await page.locator('.customradio').last().click();
    await page.locator('#okayBtn').click();
    
    console.log(await page.locator('.customradio').last().isChecked());
   await expect(page.locator('.customradio').last()).toBeChecked();

   await page.locator('#terms').click();
   expect(page.locator('#terms')).toBeChecked();
   //page.locator('#terms').uncheck();
   //expect(page.locator('#terms')).not.toBeChecked();
   //expect(await page.locator("#terms").isChecked()).toBeFalsy();

   await expect (documentLink).toHaveAttribute("class","blinkingText");




    await page.pause();
 })





 test('child windows hadle', async ({browser}) =>{
   const context = await browser.newContext();
   const page = await context.newPage();

   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   const documentoLink = page.locator('[href*="documents-request"]');

   const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      documentoLink.click(),

   ])
   const text = await newPage.locator(".red").textContent();
   const arrayText = text.split("@");
   const domain = arrayText[1].split(" ")[0];

   await page.locator('#username').fill(domain);
   await page.locator('#password').fill('Learning@830$3mK2');
   await page.locator('[type$="submit"]').click();
   
   console.log(domain);
   await page.pause();
 })