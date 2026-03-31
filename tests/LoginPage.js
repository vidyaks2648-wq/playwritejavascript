
// //class LoginPage {
//   constructor(page) {
//     this.page = page;

//     // App login button that redirects to Google
//    // this.googleLoginBtn = page.locator('button:has-text("Sign In with Google")');
//   }

//   async goToLoginPage() {
//     await this.page.goto('https://dev.pazy.in/login');
//   }

//   async clickGoogleLogin() {
//     await this.googleLoginBtn.click();
//   }
// }

// module.exports = { LoginPage };

class LoginPage {
  constructor(page) {
    this.page = page;

    this.billPayTab = page.getByText('Bill Pay');
  }

  async goToBillPay() {
    await this.billPayTab.click();
  }

  async verifyBillPayPage() {
    await this.page.waitForURL('https://dev.pazy.in/my-invoices', { timeout: 10000 });
  }
}

module.exports = { HomePage };

