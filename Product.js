class Product{
    constructor(name,description,price,inStock){
        this.name = name;
        this.description = description;
        this.price = price;
        this.inStock = 0;
    }
    addToStock(quantityAdd) {
        this.inStock += quantityAdd;
    }

    calculateDiscount(percentage) {
        const discount = percentage/100* this.price;
        const priceFinal = this.price - discount;
    this.price = priceFinal;
        console.log(`Valor final do produto é: ${priceFinal}`);
    }
}

const psCinco = new Product("PlayStation 5","Um console de nova geração da PlayStation com SSD ultra-rápido, gráficos 4K/120Hz e controles com resposta tátil adaptativa.",3500);

console.log(psCinco);

psCinco.addToStock(50);
psCinco.calculateDiscount(50);

console.log(psCinco);