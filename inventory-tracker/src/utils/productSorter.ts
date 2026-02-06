import { Product } from "../models/Product.ts";

type SortOrder = "asc" | "desc";

export class ProductSorter {
    /**
     * Sort products by price
     * @param products - Array of products to sort
     * @param order - Sort order: "asc" (ascending) or "desc" (descending)
     * @returns Sorted array of products
     */
    static sortByPrice(products: Product[], order: SortOrder = "asc"): Product[] {
        const sorted = [...products].sort((a, b) => {
            return order === "asc" ? a.price - b.price : b.price - a.price;
        });
        return sorted;
    }

    /**
     * Sort products by name
     * @param products - Array of products to sort
     * @param order - Sort order: "asc" (ascending) or "desc" (descending)
     * @returns Sorted array of products
     */
    static sortByName(products: Product[], order: SortOrder = "asc"): Product[] {
        const sorted = [...products].sort((a, b) => {
            const comparison = a.name.localeCompare(b.name);
            return order === "asc" ? comparison : -comparison;
        });
        return sorted;
    }

    /**
     * Sort products by multiple criteria
     * @param products - Array of products to sort
     * @param criteria - Primary sort criteria ("price" or "name")
     * @param order - Sort order: "asc" (ascending) or "desc" (descending)
     * @returns Sorted array of products
     */
    static sort(
        products: Product[],
        criteria: "price" | "name" = "price",
        order: SortOrder = "asc"
    ): Product[] {
        if (criteria === "price") {
            return this.sortByPrice(products, order);
        } else if (criteria === "name") {
            return this.sortByName(products, order);
        }
        return products;
    }
}
