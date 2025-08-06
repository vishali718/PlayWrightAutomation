const {test} = require('@playwright/test');
test('testcaseexample', async ({browser,page})=>  //playwright thinks this guy do not have special inject cookies or proxy so he needs only default browser so you need to provide default varaiable 'page'
{
//chrome -pligins /cookies are all present 
// annonomyous function will removed in java script another versions => fat keyword    
//java script is aschynchrous it does not do sequential execution so we need to write await in every step so we need to represent the function in async 
const context = await browser.newContext();// this method will help you to open new or fresh browser or new instance , we are stored in a variable context
const page = await context.newPage();// the presh page is open for you in desired browser as of now the fresh instace is iopened with out any cookeis or proxy on that freesh instance we opened a page 
await page.goto("");
} );
// this is easy method for opening a default browser 
test('testcaseexample', async ({page})=>  //playwright thinks this guy do not have special inject cookies or proxy so he needs only default browser so you need to provide default varaiable 'page'
{
await page.goto("");
} );

// css is valid when error message is shown if we want to extract the error message textcontent() is the 
await page.locator("").textcontent()
username.type();// here await is not required because it only requires when we are performing actions 
const username = await page.locator() 

// traverse means going from p to c
//await page.locator().textcontent
