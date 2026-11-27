const {test,expect} = require('@playwright/test')


test('browser context playwright tes ',async ({browser}) =>{
    browser.newContext()

    //chrome- plugins/ cookies
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto('https://www.google.com/')
})


test('page context playwright tes ',async ({page}) =>{
   
    await page.goto('http://localhost:3000')
    console.log(await page.title());
    //await expect(page).toHaveTitle("Document")
    await page.locator('input#email').fill('te@te.com');
    await page.locator('#password').fill('12345');
    await page.locator("[type='submit']").click();
   

    //click on the link to navigate to the chapter index page
    await page.locator('#narneiroNavbar a[href="/chapter/index"]').click();
    await page.locator('.chapter-hero-content a[href="/chapter/admin/new"]').click();

    await page.locator('input#title').fill('new teste 777')
    await page.locator('input#ordem').fill('79')

    //save on base
    await page.frameLocator('#content_ifr').locator('body#tinymce').fill('testeeeeeeee');
    await page.locator('button.btn-chapter-save').click();

    //consult after save in the bank
    await page.getByText('new teste 777').click();
    
    await page.pause();
})


test('page context playwright test ',async ({page}) =>{
  
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/')
    const username = page.locator('#username')
    const singin = page.locator('#signInBtn')
    const cardtitle = page.locator('.card-body a');

    await username.fill('rahulshetty');
    await page.locator("[type='password']").fill('Learning@830$3mK2');
    await singin.click();

    console.log(await page.locator("[style*='block']").textContent()); //textContent() extrate the text from that element// when i put * i can put parcial valor, i dont need put all valor

    //page.locator('#signInBtn') = isso e um locator
    await expect(page.locator("[style*='block']")).toContainText('Incorrect');
    //
    await username.fill('rahulshettyacademy');
    await singin.click();
   // console.log(await cardtitle.first().textContent())
   // console.log(await cardtitle.nth(1).textContent())

    const allTitle =  await cardtitle.allTextContents() //allTextContents() extrate all text from that element
    console.log(allTitle)

    //await page.pause();
 })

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

    console.log(await page.locator('[style$="text-transform: uppercase;"]').nth(0).textContent());
    //await page.pause();

 })