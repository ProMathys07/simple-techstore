import { Product } from "@/types/Product";

/**
 * Données initiales des produits
 * Dans une vraie app, ces données viendraient d'une API ou base de données
 */
export const initialProducts: Product[] = [
  { id: 1, name: "Clavier Custom Alu", price: 289.99, category: "Informatique", stock: 5, promo: false, image: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&q=80" },
  { id: 2, name: "Souris Pro Wireless", price: 145.00, category: "Informatique", stock: 8, promo: true, image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80" },
  { id: 3, name: "Écran OLED 4K", price: 850.00, category: "Informatique", stock: 0, promo: false, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80" },
  { id: 4, name: "Casque Hi-Fi Open-Back", price: 420.00, category: "Audio", stock: 15, promo: false, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80" },
  { id: 5, name: "Enceintes Studio", price: 275.00, category: "Audio", stock: 12, promo: true, image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800&q=80" },
  { id: 6, name: "Setup Stream Pro", price: 155.00, category: "Informatique", stock: 20, promo: false, image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80" }
];

/**
 * Liste des catégories disponibles pour le filtre
 */
export const categories = ["Tous", "Informatique", "Audio"];
