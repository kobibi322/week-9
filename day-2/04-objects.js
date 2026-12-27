// exe 1
const book = { title: "1984", author: "Orwell", year: 1949 };
console.log(book.title);
console.log(book["author"]); 

// exe 2
const book = { title: "1984", author: "Orwell", year: 1949 };
const field = "year";
console.log(book[field]);

// exe 3
const student = {
  name: "דנה",
  address: { city: "חיפה", zip: "3200000" }
};
console.log(student.address.city);

// exe 4
const product = { name: "עט", price: 5 };
product.inStock = true;
product.price = 6;
delete product.inStock;
console.log(product);

// exe 5
const rectangle = {
  width: 4,
  height: 5,
  area() {
    return this.width * this.height;
  }
};
console.log(rectangle.area());

// exe 6
rectangle.perimeter = function () {
  return 2 * (this.width + this.height);
};
console.log(rectangle.perimeter());

// exe 7
const counter = {
  value: 0,
  increment() {
    this.value++;
  }
};
counter.increment();
counter.increment();
console.log(counter.value);
