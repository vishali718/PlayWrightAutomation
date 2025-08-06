 const {test, expect} = require("@playwright/test");

test('MyFirstTestCase with browser' , async ({browser})=>
{
  const context = await browser.newContext();  
  const page = await context.newPage();
  await expect(page).toHaveTitle("Google");
});

test ('MySecondtestcase with page', async ({page})=>
{
  //await page.goto("https://www.google.com");
  //console.log(await page.title());

  const username = page.locator('#username');
  const password = page.locator('#password');
  const signin = page.locator('#signInBtn');
  const cardtitiles =  page.locator('.card-body a')

  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  await username.fill("rahulshetty");
  await password.fill("learning");
  await signin.click();
  console.log(await page.locator("[style*= 'block']").textContent());
  await expect(page.locator("[style*= 'block']")).toContainText('Incorrect');
  //await username.fill("");
  await username.fill("rahulshettyacademy");
  await signin.click();
  console.log(await cardtitiles.first().textContent());// gives the first element in that array
  console.log(await cardtitiles.nth(0).textContent());//gives the first element 
  //await page.waitForLoadState('networkidle');
  await cardtitiles.first().waitFor();
  const alltitles = await cardtitiles.allTextContents(); // it returns array of multiple elements 
  console.log(alltitles);
});


 test ('UIControls', async ({page})=>
 {
     await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
       const username = page.locator('#username');
       const password = page.locator('#password');//
       const signin = page.locator('#signInBtn');

       const doclink = page.locator("[href*= 'documents-request']");
      // await page.locator("select.formcontrol").selectOption("consult"); we use this tagname.class 
      const dropdown = page.locator("select.form-control");
      await dropdown.selectOption("consult");
  
     await page.locator('.radiotextsty').last().click(); // click will do it wait if it not displayed and wait upto 30 seconds
     await page.locator("#okayBtn").click();
      //assertion 
      //await expect(page.locator('.radiotextsty').last().click()).toBeChecked();// expect pass your locator if it not check it will kickoff with failure 
      console.log(await page.locator('.radiotextsty').last().isChecked());// this is not an assertion  this is just to print your output the output will print true 
      await page.locator('#terms').click();
      await expect(page.locator('#terms')).toBeChecked();
      await page.locator('#terms').uncheck();/
      expect(await page.locator('#terms').isChecked()).toBeFalsy(); // this is to know whether checkbox not ticked 
       await expect(doclink).toHaveAttribute("class","blinkingText");
       
});

       
  


    test.only('child windows handling', async ({browser}) =>
      {
        const context = await browser.newContext()
        const page = await context.newPage();
        await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
        const username = page.locator('#username');
        const documentlink =  await page.locator("[href*= 'documents-request']");
       //new page completely
       const [newPage] = await Promise.all(
        [

          context.waitForEvent('page'),
          documentlink.click(),// new page is opening 
          
        ])
      const  text1 =  await newPage.locator(".red").textContent();
      const arraytext=  text1.split("@");
      const domain =  arraytext[1].split(" ")[0]
      const cleardomain= domain.split('.')[0]
      

     
      


      






      })
