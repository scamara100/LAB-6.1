import { Product } from "./Product.ts";

interface DiscountableProduct {
    applyDiscount(discountPercentage: number): void;
}

export class PhysicalProduct extends Product implements DiscountableProduct {
    weight: number;

    constructor(sku: string, name: string, price: number, weight: number) {
        super(sku, name, price);
        this.weight = weight;
    }

    getPriceWithTax(): number {
        return this.price * 0.10 + this.price;
    }

    get formattedWeight(): string {
        return `${this.weight} kg`
    }

    applyDiscount(discountPercentage: number): void {
        if (discountPercentage < 0 || discountPercentage > 100) {
            console.error("Discount percentage must be between 0 and 100");
            return;
        }
        this.price = this.price * (1 - discountPercentage / 100);
    }
}