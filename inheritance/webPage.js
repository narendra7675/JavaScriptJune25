class Web {
  url() {
    // Inherited method
    console.log('web url');
  }

  openBrowser() {
    // Inherited method
    console.log('Browser opened');
  }
}

class Page extends Web {
  // Overriding method
  url() {
    console.log('Page url');
  }

  // Individual method
  pageTitle() {
    console.log('Page title displayed');
  }
}

class LoginPage extends Page {
  // Overriding method
  url() {
    console.log('Login page url');
  }

  // Individual method
  login(username, password) {
    console.log(`Login with ${username} / ${password}`);
  }
}

class Homepage extends Page {
  // Overriding method
  url() {
    console.log('Homepage url');
  }

  // Individual method
  welcomeMessage() {
    console.log('Welcome to Homepage!');
  }
}

export { Web, Page, LoginPage };
