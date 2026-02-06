import { PhysicalProduct } from "./models/PhysicalProduct.js";
import { DigitalProduct } from "./models/DigitalProduct.js";
import { calculateTax } from "./utils/taxCalculator.js";
import { Product } from "./models/Product.js";


const myProducts: Product[] = [
    new PhysicalProduct("myproduct123", "Laptop", 1200, 2),
    new DigitalProduct("myDigitalProduct123", "Ebook", 19.99, 12)
]


for (const product of myProducts) {
    console.log(product.displayDetails());
    console.log(calculateTax(product))
}