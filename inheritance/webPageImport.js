import { Web, Page, LoginPage } from './webPage.js';

let web = new Web();
web.url(); // web url
web.openBrowser(); // Browser opened

let page = new Page();
page.url(); // Page url (overridden)
page.pageTitle(); // Page title displayed
page.openBrowser(); // Browser opened (inherited)

let login = new LoginPage();
login.url(); // Login page url (overridden)
login.login('user1', 'pass123'); // Login with user1 / pass123
login.openBrowser(); // Browser opened (inherited)

let home = new Homepage();
home.url(); // Homepage url (overridden)
home.welcomeMessage(); // Welcome to Homepage!
home.openBrowser(); // Browser opened (inherited)
