import {test, expect} from '@playwright/test';

test.describe('login validations',()=>{

    test.beforeEach(async ({page}) =>{
        await page.goto("http://localhost:3000/");
    })

    test('all filds empity', async ({page}) =>{

        
        await page.locator("[type$='submit']").click();
        await expect(page.locator('#email')).toHaveJSProperty("validity.valid",false) //toBeInvalid() = check if the element is invalid (if it is invalid the tast is successfuly)
        const emailMessage = await page.locator("#email").evaluate( element => element.validationMessage); // check if there is a message in the element, if there is a message it will return the message, if not it will return an empty string
        expect(emailMessage).not.toBe(""); //. check if the message is not empty, if it is not empty the test is successfuly


        await expect(page.locator('#password')).toHaveJSProperty("validity.valid",false)
        const passwordMessage = await page.locator("#password").evaluate( element => element.validationMessage);
        expect(passwordMessage).not.toBe("");

    
    })

   test('email empity', async ({page}) =>{
        await page.locator("#password").fill("12345");
        await page.locator("[type$='submit']").click();
        await expect(page.locator("#email")).toHaveJSProperty("validity.valid",false)
        const emailMessage = await page.locator('#email').evaluate( element => element.validationMessage);
        expect(emailMessage).not.toBe("");
    })

    test('password empity', async ({page}) =>{
        await page.locator('#email').fill('te@te.com');
        await page.locator("[type$='submit']").click();
        await expect(page.locator('#password')).toHaveJSProperty("validity.valid",false)
        const passwordMEssage = await page.locator('#password').evaluate(element => element.validationMessage);
        expect(passwordMEssage).not.toBe("");
    })

    test('invalid format email', async ({page}) =>{
        await page.locator('#email').fill('qwe123411');
        await page.locator("#password").fill("12345");
        await page.locator("[type$='submit']").click();

        await expect(page.locator("#email")).toHaveJSProperty("validity.valid",false)
        const emailMessage = await page.locator('#email').evaluate( element => element.validationMessage);
        expect(emailMessage).not.toBe("");
        console.log(emailMessage)

    })

    test('email not registred', async({page}) =>{
        await page.locator('#email').fill('tet@te.com');
        await page.locator('#password').fill('12345');
        await page.locator('[type$="submit"]').click();

        await expect(page.locator(".alert-danger")).toBeVisible();
        await expect(page.locator(".alert-danger")).toHaveText('User not found')
        

    })

    test('password invalid', async({page})=>{
        await page.locator('#email').fill('te@te.com');
        await page.locator('#password').fill('123456');
        await page.locator('[type$="submit"]').click();

        await expect(page.locator(".alert-danger")).toBeVisible();
        await expect(page.locator(".alert-danger")).toHaveText('Senha incorreta');
    })

    test('email with space', async({page})=>{
        await page.locator('#email').fill('te @te.com');
        await page.locator('#password').fill('12345');
        await page.locator('[type$="submit"]').click();

        await expect(page.locator('#email')).toHaveJSProperty("validity.valid",false)
        const emailMessage = await page.locator('#email').evaluate(element => element.validationMessage);
        expect(emailMessage).not.toBe("");
        console.log(emailMessage);
    })

    test('login successfuly', async ({page}) =>{
        await page.locator('#email').fill('te@te.com');
        await page.locator('#password').fill('12345');

        await page.locator('[type$="submit"]').click();
        await expect(page).toHaveURL('http://localhost:3000/index')

        //const cookies = await page.context().cookies(); // catch cookie from browse
       //expect(cookies.some( cookie => cookie.name === 'connect.sid')).toBeTruthy(); // some  check if there are any cookie with the name informed // toBeTruthy check if the cookie informed existe

        await page.goto('http://localhost:3000/chapter/admin/new')
        await expect(page).toHaveURL("http://localhost:3000/chapter/admin/new")


    })

    test('access protected page with out login', async ({page}) =>{
        await page.goto('http://localhost:3000/chapter/admin/new');
        await expect(page).toHaveURL('http://localhost:3000/user/login')
    })

    test.only('access protected page after log out', async ({page}) =>{
        await page.locator("#email").fill("te@te.com");
        await page.locator("#password").fill("12345")
        await page.locator("[type$='submit']").click();

        await expect(page).toHaveURL('http://localhost:3000/index');
        await page.locator('a[href="/logout"]').click();

        await expect(page).toHaveURL('http://localhost:3000/user/login');
        await page.goto('http://localhost:3000/chapter/admin/new')
        await expect(page).toHaveURL('http://localhost:3000/user/login');

        await page.pause();
    })
    //test('email not registered')

    //test('incorret password')











})