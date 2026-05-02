import darkFormalShirt from "@/assets/products/dark-formal-shirt.jpg";
import beigeWaffleShirt from "@/assets/products/beige-waffle-shirt.jpg";
import yellowTshirt from "@/assets/products/yellow-tshirt.jpg";
import blackCasualShirt from "@/assets/products/black-casual-shirt.jpg";
import redTshirt from "@/assets/products/red-tshirt.jpg";
import vintageDenimShirt from "@/assets/products/vintage-denim-shirt.jpg";

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  image: string;
  category: "Shirts" | "T-Shirts";
}

export const products: Product[] = [
  {
    id: "1",
    name: "Dark Navy Formal Shirt",
    price: 59.99,
    originalPrice: 89.99,
    rating: 4.8,
    reviews: 124,
    image: darkFormalShirt,
    category: "Shirts",
  },
  {
    id: "2",
    name: "Beige Waffle Texture Shirt",
    price: 49.99,
    originalPrice: 74.99,
    rating: 4.6,
    reviews: 89,
    image: beigeWaffleShirt,
    category: "Shirts",
  },
  {
    id: "3",
    name: "Sunshine Yellow T-Shirt",
    price: 29.99,
    originalPrice: 44.99,
    rating: 4.7,
    reviews: 203,
    image: yellowTshirt,
    category: "T-Shirts",
  },
  {
    id: "4",
    name: "Classic Black Casual Shirt",
    price: 54.99,
    originalPrice: 79.99,
    rating: 4.9,
    reviews: 156,
    image: blackCasualShirt,
    category: "Shirts",
  },
  {
    id: "5",
    name: "Red Crew-Neck T-Shirt",
    price: 24.99,
    originalPrice: 39.99,
    rating: 4.5,
    reviews: 178,
    image: redTshirt,
    category: "T-Shirts",
  },
  {
    id: "6",
    name: "Vintage Denim Shirt",
    price: 64.99,
    originalPrice: 99.99,
    rating: 4.7,
    reviews: 95,
    image: vintageDenimShirt,
    category: "Shirts",
  },
];