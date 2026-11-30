const BasePage = require('./BasePage');

class LoginPage extends BasePage {
  constructor(page){
    super(page);
    this.emailId = this.page.getByRole('textbox', { name: 'Email' });
    this.password = this.page.locator('#userPassword');
    this.loginButton = this.page.getByRole('button', { name: 'Login' });
  }

  async login(email ,pass){
    await this.fill(this.emailId , email);
    await this.fill(this.password , pass);
    await this.click(this.loginButton);
  }
}
module.exports=LoginPage;