
import { Product } from "@/hooks/useCart";

export const initialProducts: Product[] = [
    {
        id: '1',
        name: "T-shirt with multiple colors, for men",
        price: 10.30,
        image: '/image/cloth/1.jpg',
        hint: 't-shirt',
        rating: 4.5,
        originalPrice: 20.60
    },
    {
        id: '2',
        name: "Jeans shorts for men, blue color",
        price: 10.30,
        image: '/image/cloth/2.jpg',
        hint: 'jeans shorts',
        rating: 4.8
    },
    {
        id: '3',
        name: "Brown winter coat medium size",
        price: 12.50,
        image: '/image/cloth/3.jpg',
        hint: 'winter coat',
        rating: 4.9,
        originalPrice: 25.00
    },
    {
        id: '4',
        name: "Jeans bag for travel for men",
        price: 34.00,
        image: '/image/cloth/4.jpg',
        hint: 'denim bag',
        rating: 4.7
    },
    {
        id: '5',
        name: "Leather wallet",
        price: 99.00,
        image: '/image/cloth/5.jpg',
        hint: 'wallet',
        rating: 5.0
    },
    {
        id: '6',
        name: "Canon camera black, 100x zoom",
        price: 9.99,
        image: '/image/tech/1.jpg',
        hint: 'camera',
        rating: 4.2,
        originalPrice: 15.00
    },
    {
        id: '7',
        name: "Headset for gaming with mic",
        price: 8.99,
        image: '/image/tech/2.jpg',
        hint: 'gaming headset',
        rating: 4.6
    },
    {
        id: '8',
        name: "Smartwatch silver color modern",
        price: 10.20,
        image: '/image/tech/3.jpg',
        hint: 'smartwatch',
        rating: 4.8
    },
    {
        id: '9',
        name: "Blue wallet for men leather material",
        price: 10.20,
        image: '/image/cloth/6.jpg',
        hint: 'wallet',
        rating: 4.5
    },
    {
        id: '10',
        name: "Jeans bag for travel for men",
        price: 80.95,
        image: '/image/cloth/7.jpg',
        hint: 'travel bag',
        rating: 4.9,
        originalPrice: 100.00
    },
    { 
        id: "11", 
        name: "Xiaomi Redmi 8 Original", 
        price: 32.00, 
        image: "/image/tech/4.jpg", 
        hint: "blue phone",
        rating: 4.1
    },
    { 
        id: "12", 
        name: "Apple Smart Watch 2", 
        price: 32.00, 
        image: "/image/tech/5.jpg", 
        hint: "smartwatch",
        rating: 4.6
    },
    { 
        id: "13", 
        name: "Gaming Headphones", 
        price: 32.00, 
        image: "/image/tech/6.jpg", 
        hint: "headphones",
        rating: 4.3
    },
    { 
        id: "14", 
        name: "Levi's Blue Jeans", 
        price: 32.00, 
        image: "/image/cloth/1.jpg", 
        hint: "jeans",
        rating: 4.8
    },
    { 
        id: "15", 
        name: "Modern Coffee Pot", 
        price: 32.00, 
        image: "/image/interior/1.jpg", 
        hint: "coffee pot",
        rating: 4.0
    },
    { 
        id: "16", 
        name: "Brown Leather Wallet", 
        price: 32.00, 
        image: "/image/cloth/2.jpg", 
        hint: "leather wallet",
        rating: 4.9
    },
    { 
        id: "17", 
        name: "Men Blazers Sets Elegant Formal", 
        price: 7.00, 
        image: "/image/cloth/3.jpg", 
        hint: "blazer set",
        rating: 4.7
    },
    { 
        id: "18", 
        name: "Men Shirt Sleeve Polo Contrast", 
        price: 7.00, 
        image: "/image/cloth/4.jpg", 
        hint: "polo shirt",
        rating: 4.6
    },
    { 
        id: "19", 
        name: "Apple Watch Series Space Gray", 
        price: 7.00, 
        image: "/image/tech/7.jpg", 
        hint: "apple watch",
        rating: 4.9
    },
    { 
        id: "20", 
        name: "Basketball Crew Socks Long Stuff", 
        price: 7.00, 
        image: "/image/cloth/5.jpg", 
        hint: "basketball socks",
        rating: 4.2
    },
    { 
        id: "21", 
        name: "New Summer Men's castrol T-Shirts", 
        price: 7.00, 
        image: "/image/cloth/6.jpg", 
        hint: "summer t-shirt",
        rating: 4.5
    },
    {
        id: '22',
        name: "GoPro HERO6 4K Action Camera - Black",
        price: 99.50,
        originalPrice: 128.00,
        rating: 4.5,
        image: "/image/tech/8.jpg",
        hint: "action camera",
    },
    {
        id: '23',
        name: "Soft elegant bed sheets",
        price: 99.50,
        originalPrice: 128.00,
        rating: 4.5,
        image: "/image/interior/2.jpg",
        hint: "bed sheets",
    },
    {
        id: '24',
        name: "Comfortable office chair",
        price: 99.50,
        originalPrice: undefined,
        rating: 4.5,
        image: "/image/interior/3.jpg",
        hint: "office chair",
    },
    {
        id: '25',
        name: "Tablet Thin and Light",
        price: 99.50,
        originalPrice: 128.00,
        rating: 4.8,
        image: "/image/tech/9.jpg",
        hint: "tablet",
    },
    {
        id: '26',
        name: "Professional DSLR Camera",
        price: 499.50,
        originalPrice: 599.00,
        rating: 4.9,
        image: "/image/tech/10.jpg",
        hint: "camera",
    },
    {
        id: '27',
        name: "Wooden kitchen utensils",
        price: 99.50,
        originalPrice: undefined,
        rating: 4.5,
        image: "/image/interior/4.jpg",
        hint: "kitchen utensils",
    }
];

const LOCAL_STORAGE_KEY = 'products';

// On the client, we try to load products from localStorage.
// On the server, we'll always use the initialProducts.
const getStoredProducts = () => {
    if (typeof window === 'undefined') {
        return initialProducts;
    }
    try {
        const storedProducts = window.localStorage.getItem(LOCAL_STORAGE_KEY);
        if (storedProducts) {
             const parsed = JSON.parse(storedProducts);
             if (Array.isArray(parsed) && parsed.length > 0) {
                return parsed;
             }
        }
        window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(initialProducts));
        return initialProducts;
    } catch (error) {
        console.error("Failed to read from localStorage", error);
        return initialProducts;
    }
};

export function getProducts(): Product[] {
    if (typeof window !== 'undefined') {
        const storedProducts = window.localStorage.getItem(LOCAL_STORAGE_KEY);
        if (storedProducts) {
            try {
                const parsed = JSON.parse(storedProducts);
                 if (Array.isArray(parsed) && parsed.length > 0) {
                    return parsed;
                 }
            } catch (e) {
                console.error("Failed to parse products from localStorage", e);
                // Fallback to initial if parsing fails
            }
        }
        // If nothing in local storage or it's empty, set it
        window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(initialProducts));
        return initialProducts;
    }
    return initialProducts;
}

export function saveProducts(productsToSave: Product[]) {
    if (typeof window !== 'undefined') {
        try {
            window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(productsToSave));
        } catch (error) {
            console.error("Failed to write to localStorage", error);
        }
    }
}

export function getProductById(id: string): Product | undefined {
    return getProducts().find((p: Product) => p.id === id);
}

export function addProduct(product: Omit<Product, 'id'>) {
    const currentProducts = getProducts();
    const newProduct: Product = {
        ...product,
        id: Date.now().toString(), // Simple unique ID generation
    };
    const updatedProducts = [...currentProducts, newProduct];
    saveProducts(updatedProducts);
    return newProduct;
}

export function updateProduct(updatedProduct: Product) {
    const currentProducts = getProducts();
    const productIndex = currentProducts.findIndex((p: Product) => p.id === updatedProduct.id);
    if (productIndex > -1) {
        const updatedProducts = [...currentProducts];
        updatedProducts[productIndex] = updatedProduct;
        saveProducts(updatedProducts);
        return updatedProduct;
    }
    return null;
}

export function deleteProduct(productId: string) {
    const currentProducts = getProducts();
    const updatedProducts = currentProducts.filter((p: Product) => p.id !== productId);
    saveProducts(updatedProducts);
}

export { Product };
