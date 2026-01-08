Feature('login');

Scenario('Login com sucesso',  ({ I }) => {

    I.amOnPage('https://automationpratice.com.br/') // acessa a pagina
    I.click('Login') // clica no botão login
    I.waitForText('Login', 10) // espera o texto login aparecer na tela em 10 segundos
    I.fillField('#user','testejulio@gmail.com') // preenche o campo e-mail
    I.fillField('#password','123456') // preenche o campo senha
    I.click('#btnLogin') // clica no botão entrar para validar o login
    I.waitForText('Login realizado', 5) // espera o texto de aprovação do login aparecer na tela em 5 segundos 
}).tag('@teste1') // isola a automação para excutar somente o que eu por a tag no console. 

Scenario('Tentando Logar digitando apenas o e-mail',  ({ I }) => {

    I.amOnPage('https://automationpratice.com.br/')
    I.click('Login')
    I.waitForText('Login', 10)
    I.fillField('#user','testejulio@gmail.com')
    I.click('#btnLogin')
    I.waitForText('Senha inválida.', 5)
}).tag('@teste2')

Scenario('Tentando logar sem digitar e-mail e senha',  ({ I }) => {

    I.amOnPage('https://automationpratice.com.br/')
    I.click('Login')
    I.waitForText('Login', 10)
    I.click('#btnLogin')
    I.waitForText('E-mail inválido.', 5)
    
}).tag('@teste3')

Scenario('Tentando Logar digitando apenas a senha',  ({ I }) => {

    I.amOnPage('https://automationpratice.com.br/')
    I.click('Login')
    I.waitForText('Login', 10)
    I.fillField('#password','123456')
    I.click('#btnLogin')
    I.waitForText('E-mail inválido.', 5)
 }).tag('@teste4')