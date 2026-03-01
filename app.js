// oop: access,hide,class,object,child,parent

//abstraction: hide:access : by using method
// enscaption private variable :#create
// add to card

class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }

  getinfo() {
    return "product name is " + this.name;
  }
}

//inheritance
// let product=[]
class specialProduct extends Product {
  constructor(name, price, quantity) {
    super(name, price);
    this.quantity = quantity;
    this.product = [];
  }

  getProductPrice() {
    return `product price is : ${this.price}`;
  }

  setObject(product) {
    localStorage.setItem("item", product);
  }

  getObject() {
    this.product = JSON.parse(localStorage.getItem("item")) || [];
  }

  addProduct() {
    console.log(this.product);
    var object = {
      name: this.name,
      price: this.price,
      quantity: this.quantity,
    };
    this.getObject();
    this.product.push(object);
    this.setObject(JSON.stringify(this.product));
  }

  getAllProduct() {
    super.getinfo(); //aprent function
    this.getObject()
    console.log( this.product);
  }
  getinfo() {
    return "product name is : " + this.name;
  }

}
class Cart {
  constructor(name, email) {
    ((this.name = name), (this.email = email));
  }
  #product = []; //private varaiable

  addTocard(item) {
    this.#product.add(item);
  }

  getALLAddTocard() {
    return this.#product;
  }
}

let addtoProduct = document.getElementById("addtoProduct");

addtoProduct.addEventListener("click", () => {
  let name = document.getElementById("name");
  let price = document.getElementById("price");
  let quantity = document.getElementById("quantity");

  let specialProductNew = new specialProduct(
    name.value,
    price.value,
    quantity.value,
  );
  console.log(specialProductNew);
  specialProductNew.addProduct();
  alert("add new product");
});

let viewAllData = document.getElementById("viewAllData");

viewAllData.addEventListener("click", () => {
  let specialProductNew = new specialProduct();
  specialProductNew.getAllProduct();
});
