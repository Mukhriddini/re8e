// Задача 2: Transport → Car, Bike
class Transport {
  constructor(brand, year) { this.brand = brand; this.year = year; }
}
class Car extends Transport {
  constructor(brand, year, doors) { super(brand, year); this.doors = doors; }
}
class Bike extends Transport {
  constructor(brand, year, type) { super(brand, year); this.type = type; }
}

// Задача 6: Book → Fiction, NonFiction
class Book {
  constructor(title, author, pages) {
    this.title = title; this.author = author; this.pages = pages;
  }
}
class Fiction extends Book {
  constructor(title, author, pages, genre) { super(title, author, pages); this.genre = genre; }
}
class NonFiction extends Book {
  constructor(title, author, pages, topic) { super(title, author, pages); this.topic = topic; }
}

// Задача 7: Product → Discounted, Premium
class Product {
  constructor(price) { this.price = price; }
  getPrice() { return this.price; }
}
class DiscountedProduct extends Product {
  constructor(price, discount) { super(price); this.discount = discount; }
  getPrice() { return super.getPrice() * (1 - this.discount / 100); }
}
class PremiumProduct extends Product {
  constructor(price, markup) { super(price); this.markup = markup; }
  getPrice() { return super.getPrice() * (1 + this.markup / 100); }
}

// Задача 8: Person → Student, Teacher
class Person {
  constructor(name, age) { this.name = name; this.age = age; }
}
class Student extends Person {
  constructor(name, age, grade) { super(name, age); this.grade = grade; }
  study() { console.log(`${this.name} учится`); }
}
class Teacher extends Person {
  constructor(name, age, subject) { super(name, age); this.subject = subject; }
  teach() { console.log(`${this.name} преподаёт ${this.subject}`); }
}

// Тесты
console.log('=== Objects ===');
console.log(new Car('Toyota', 2020, 4));
console.log(new Fiction('Война и мир', 'Толстой', 1225, 'роман').genre);
console.log('Discount:', new DiscountedProduct(100, 20).getPrice());
console.log('Premium:', new PremiumProduct(100, 30).getPrice());
new Student('Иван', 20, 'A').study();
new Teacher('Мария', 35, 'JS').teach();
