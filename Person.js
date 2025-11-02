class Person {
    constructor(fullname, email, password) {
        this.fullname = fullname;
        this.email = email;
        this.password = password;
    }
    login(email, password) {

        if (email === this.email && password === this.password) {
            console.log(`Login efetuado com sucesso! Bem vindo, ${this.fullname}`);
        } else {
            console.log('Email ou senha não conferem')
        }
    }
}
const danilo = new Person("Danilo Torquato", 'adtlt@hotmail.com', 123);
console.log(danilo)
danilo.login('adtlt@hotmail.com', 123);