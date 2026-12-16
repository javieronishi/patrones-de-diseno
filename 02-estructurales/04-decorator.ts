export { }

interface Coffee {
  getDescription(): string;
  getPrice(): number;
}

class SimpleCoffee implements Coffee {
  getDescription(): string {
    return 'Café simple'
  }

  getPrice(): number {
    return 10
  }
}

class CoffeeDecorator implements Coffee {
  constructor(protected coffee: Coffee) { }

  getDescription(): string {
    return this.coffee.getDescription()
  }

  getPrice(): number {
    return this.coffee.getPrice()
  }
}

class MilkDecorator extends CoffeeDecorator {
  getDescription(): string {
    return super.getDescription() + ' + leche'
  }

  getPrice(): number {
    return super.getPrice() + 2
  }
}

class SugarDecorator extends CoffeeDecorator {
  getDescription(): string {
    return super.getDescription() + ' + azúcar'
  }

  getPrice(): number {
    return super.getPrice() + 1
  }
}

// Uso del patron

let myCoffee: Coffee = new SimpleCoffee();
myCoffee = new MilkDecorator(myCoffee);
myCoffee = new SugarDecorator(myCoffee);

console.log(
  `
  Descripción: ${myCoffee.getDescription()}
  Precio: $ ${myCoffee.getPrice()}
  `
)
