import { PhysicalProduct } from "../models/PhysicalProduct.ts";

interface BulkDiscountRule {
    minQuantity?: number;
    maxQuantity?: number;
    minWeight?: number;
    maxWeight?: number;
    discountPercentage: number;
}

/**
 * BulkDiscountManager handles bulk discounts for physical products
 * Discounts can be based on quantity or total weight
 */
export class BulkDiscountManager {
    private discountRules: BulkDiscountRule[] = [];

    /**
     * Add a bulk discount rule
     * @param rule - Discount rule with quantity/weight thresholds and discount percentage
     */
    addDiscountRule(rule: BulkDiscountRule): void {
        if (rule.discountPercentage < 0 || rule.discountPercentage > 100) {
            console.error("Discount percentage must be between 0 and 100");
            return;
        }
        this.discountRules.push(rule);
        // Sort rules by minimum threshold for easier matching
        this.discountRules.sort((a, b) => {
            const aMin = a.minQuantity ?? a.minWeight ?? 0;
            const bMin = b.minQuantity ?? b.minWeight ?? 0;
            return bMin - aMin; // Descending order to apply highest discount first
        });
    }

    /**
     * Get discount for a given quantity
     * @param quantity - Number of items
     * @returns Applicable discount percentage
     */
    getDiscountByQuantity(quantity: number): number {
        for (const rule of this.discountRules) {
            if (rule.minQuantity && rule.maxQuantity) {
                if (quantity >= rule.minQuantity && quantity <= rule.maxQuantity) {
                    return rule.discountPercentage;
                }
            } else if (rule.minQuantity) {
                if (quantity >= rule.minQuantity) {
                    return rule.discountPercentage;
                }
            }
        }
        return 0;
    }

    /**
     * Get discount for a given total weight
     * @param totalWeight - Total weight in kg
     * @returns Applicable discount percentage
     */
    getDiscountByWeight(totalWeight: number): number {
        for (const rule of this.discountRules) {
            if (rule.minWeight && rule.maxWeight) {
                if (totalWeight >= rule.minWeight && totalWeight <= rule.maxWeight) {
                    return rule.discountPercentage;
                }
            } else if (rule.minWeight) {
                if (totalWeight >= rule.minWeight) {
                    return rule.discountPercentage;
                }
            }
        }
        return 0;
    }

    /**
     * Calculate bulk discount price for a product order
     * @param product - PhysicalProduct to calculate discount for
     * @param quantity - Number of items ordered
     * @returns Object with original price, discount percentage, and final price
     */
    calculateBulkDiscount(
        product: PhysicalProduct,
        quantity: number
    ): { originalPrice: number; discountPercentage: number; finalPrice: number } {
        const totalWeight = product.weight * quantity;
        const quantityDiscount = this.getDiscountByQuantity(quantity);
        const weightDiscount = this.getDiscountByWeight(totalWeight);

        // Apply the higher discount
        const applicableDiscount = Math.max(quantityDiscount, weightDiscount);
        const originalPrice = product.price * quantity;
        const finalPrice = originalPrice * (1 - applicableDiscount / 100);

        return {
            originalPrice,
            discountPercentage: applicableDiscount,
            finalPrice,
        };
    }

    /**
     * Get all active discount rules
     * @returns Array of all discount rules
     */
    getDiscountRules(): BulkDiscountRule[] {
        return [...this.discountRules];
    }

    /**
     * Clear all discount rules
     */
    clearDiscountRules(): void {
        this.discountRules = [];
    }
}
