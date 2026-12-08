class LoginPage{

    constructor(page){
        this.page=page;
        this.baseURL=process.env.BASE_URL;
        this.usernameInput=page.getByPlaceholder('Username');  
        this.passwordInput=page.getByPlaceholder('Password');
        this.loginButton=page.locator('[data-test="login-button"]')

    }
        async open(){
            console.log(`Opening the URL ${this.baseURL}`);
            await this.page.goto(this.baseURL);
            console.log(`loginPage Opened successfully`);
        }

        async login(username, password ){
            
          await this.usernameInput.fill(username);
            await this.passwordInput.fill(password);
            await this.loginButton.click();
        }


}

module.exports = {LoginPage};