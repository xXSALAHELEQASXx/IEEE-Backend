//Shopping Cart
class Item {
  constructor(title, cost) {
    this.title = title;
    this.cost = cost;
  }
}

class Customer {
  constructor(username) {
    this.username = username;
    this.basket = [];
  }

  addToBasket(item) {
    this.basket.push(item);
  }
}

class ShoppingCart {
  constructor() {
    this.entries = [];
  }

  addEntry(item) {
    this.entries.push(item);
  }

  calculateTotal() {
    return this.entries.reduce((sum, entry) => sum + entry.cost, 0);
  }
}

let customer1 = new Customer("Ali");
let laptop = new Item("Laptop", 1000);
let mouse = new Item("Mouse", 50);

customer1.addToBasket(laptop);
customer1.addToBasket(mouse);

let shoppingCart = new ShoppingCart();
shoppingCart.addEntry(laptop);
shoppingCart.addEntry(mouse);

console.log("Customer basket:", customer1.basket);
console.log("Cart total:", shoppingCart.calculateTotal());