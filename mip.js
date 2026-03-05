// ========== mip.js — Задачи 3, 4, 9 (Animals) ==========

// ЗАДАЧА 3: Employee → Manager, Developer
class Employee {
  constructor(baseSalary) {
    this.baseSalary = baseSalary;
  }
  
  calculateSalary() {
    return this.baseSalary;
  }
}

class Manager extends Employee {
  constructor(baseSalary, bonus) {
    super(baseSalary);
    this.bonus = bonus;
  }
  
  calculateSalary() {
    return super.calculateSalary() + this.bonus;
  }
}

class Developer extends Employee {
  constructor(baseSalary, hours) {
    super(baseSalary);
    this.hours = hours;
  }
  
  calculateSalary() {
    return super.calculateSalary() * (this.hours / 160); // 160 часов/мес
  }
}

// ЗАДАЧА 4: Animal → Cat, Dog, Cow
class Animal {
  sound() {
    console.log('Животное издаёт звук');
  }
}

class Cat extends Animal {
  sound() {
    console.log('Мяу!');
  }
}

class DogSimple extends Animal {
  sound() {
    console.log('Гав!');
  }
}

class Cow extends Animal {
  sound() {
    console.log('Муу!');
  }
}

// ЗАДАЧА 9: AnimalBase → Mammal → Dog (многоуровневое)
class AnimalBase {
  constructor(name) {
    this.name = name;
  }
  
  breathe() {
    console.log(`${this.name} дышит`);
  }
}

class Mammal extends AnimalBase {
  constructor(name, fur) {
    super(name);
    this.fur = fur;
  }
  
  feedMilk() {
    console.log(`${this.name} кормит молоком`);
  }
}

class Dog extends Mammal {
  constructor(name, fur, breed) {
    super(name, fur);
    this.breed = breed;
  }
  
  bark() {
    console.log(`${this.name} лает`);
  }
}

// ========== ТЕСТЫ ==========
console.log('=== Animals (Задачи 3, 4, 9) ===');

console.log('ЗАДАЧА 3 — Зарплаты:');
console.log('Manager:', new Manager(50000, 10000).calculateSalary()); // 60000
console.log('Developer:', new Developer(40000, 200).calculateSalary()); // 50000

console.log('\nЗАДАЧА 4 — Звуки:');
new Cat().sound();     // Мяу!
new DogSimple().sound(); // Гав!
new Cow().sound();     // Муу!

console.log('\nЗАДАЧА 9 — Dog (многоуровневое):');
const dog = new Dog('Рекс', true, 'Лабрадор');
dog.breathe();   // Рекс дышит (от AnimalBase)
dog.feedMilk();  // Рекс кормит молоком (от Mammal)
dog.bark();      // Рекс лает (от Dog)
console.log('Порода:', dog.breed); // Лабрадор
