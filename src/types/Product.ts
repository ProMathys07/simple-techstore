/**
 * Interface définissant la structure d'un produit
 * Utilisée pour typer les données dans toute l'application
 */
export interface Product {
  id: number;          // Identifiant unique
  name: string;        // Nom du produit
  price: number;       // Prix en euros
  category: string;    // Catégorie (Informatique, Audio, etc.)
  stock: number;       // Quantité en stock
  promo: boolean;      // En promotion ou non
  image?: string;      // URL de l'image du produit
}
