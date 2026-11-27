import {test, expect} from '@playwright/test';



test.describe('Character task',()=>{


    test('Create Character', async ({page}) =>{
        await page.goto('http://localhost:3000/');


        page.pause();


    })
})