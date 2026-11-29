import {test, expect} from '@playwright/test';



test.describe('Character task dashboard',()=>{

    test.beforeEach(async ({page}) =>{
        await page.goto("http://localhost:3000/");
        await page.locator("#email").fill("te@te.com");
        await page.locator("#password").fill("12345");
        await page.locator("[type$='submit']").click();

        await expect(page).toHaveURL("http://localhost:3000/index");
        await page.locator(".nav-link[href='/character/index']").click();

    })


    test('check list dashboard', async ({page}) =>{
        await expect(page.locator('.character-table')).toBeVisible();// check if the table with the character is visible
        await expect(page.locator('.character-table tbody tr')).not.toHaveCount(0); // check if there is more than 1 character
        await expect(page.locator('.character-name').first()).toBeVisible(); // if the name of the first character on the table

    })
    test('search by name', async({page}) =>{
        const name = await page.locator('.character-name').first().textContent();
        await page.locator('[name$="search"]').fill(name.trim()); // name.trim() remove space before and after de string
        await page.locator('.chapter-search [type$="submit"]').click();
        await expect(page.locator('.character-name').first()).toHaveText(name.trim());
        console.log(page.locator('.character-name').first().textContent())
    })

    test('search by nickname', async({page}) =>{
        const nickname = await page.locator('.character-table tbody tr').nth(1).locator('td').nth(1).textContent();
        await page.locator('[name$="search"]').fill(nickname.trim());
        await page.locator('.chapter-search [type$="submit"]').click();
        await expect(page.locator('.character-table tbody tr').first().locator('td').nth(1)).toHaveText(nickname.trim());
        console.log(await page.locator('.character-table tbody tr').first().locator('td').nth(1).textContent());

    })


    test.only('search by status and check if count match', async({page}) =>{
        const status = await page.locator('.character-state').first().textContent();
        await page.locator('[name$="search"]').fill(status.trim());
        await page.locator('.chapter-search [type$="submit"]').click();
        
        const expected = await page.locator('.character-state').filter({hasText: status.trim()}).count();
        const result = await page.locator('.character-table tbody tr').count();

        await expect(result).toBe(expected);
    })
})

test.describe('creat and save characters',()=>{


    test('Create Character', async ({page}) =>{
        await page.goto('http://localhost:3000/');


        page.pause();


    })
})

test.describe('delet characters',()=>{


    test('Create Character', async ({page}) =>{
        await page.goto('http://localhost:3000/');


        page.pause();


    })
})


test.describe('update and save characters',()=>{


    test('Create Character', async ({page}) =>{
        await page.goto('http://localhost:3000/');


        page.pause();


    })
})

test.describe('pagination of characters',()=>{


    test('Create Character', async ({page}) =>{
        await page.goto('http://localhost:3000/');


        page.pause();


    })
})

test.describe('authentication fuctio characters',()=>{


    test('Create Character', async ({page}) =>{
        await page.goto('http://localhost:3000/');


        page.pause();


    })
})