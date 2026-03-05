// Задача 1: Figure → Circle
class Figure {
  getArea() { throw new Error('Реализуй getArea()'); }
}
class Circle extends Figure {
  constructor(radius) { super(); this.radius = radius; }
  getArea() { return Math.PI * this.radius ** 2; }
}

// Задача 5: Rectangle → Square  
class Rectangle {
  constructor(width, height) {
    this.width = width; this.height = height;
  }
  getArea() { return this.width * this.height; }
  getPerimeter() { return 2 * (this.width + this.height); }
}
class Square extends Rectangle {
  constructor(side) { super(side, side); }
}

// Задача 10: Shape → Triangle, Rectangle
class Shape {
  getArea() { throw new Error('Переопредели getArea()'); }
}
class Triangle extends Shape {
  constructor(base, height) { super(); this.base = base; this.height = height; }
  getArea() { return 0.5 * this.base * this.height; }
}

// Тесты
console.log('=== Shapes ===');
console.log('Circle:', new Circle(5).getArea().toFixed(2));
console.log('Square:', new Square(5).getPerimeter());
console.log('Triangle:', new Triangle(3, 8).getArea());
