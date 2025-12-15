<template>
  <div :class="['min-h-screen', isDark ? 'bg-slate-900 text-white' : 'bg-white text-black']">
    <!-- 
      En-tête de l'application 
      Utilisation de classes dynamiques pour le thème sombre/clair
    -->
    <header :class="['border-b p-4', isDark ? 'border-slate-700 bg-slate-800' : 'border-gray-200 bg-white']">
      <div class="max-w-6xl mx-auto flex justify-between items-center">
        <div class="flex items-center gap-3">
          <!-- Logo "Style" restauré -->
          <div class="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white shadow-lg">
            <i class="fas fa-cube text-xl"></i>
          </div>
          <div>
            <h1 class="text-2xl font-bold">TechStore</h1>
            <p class="text-sm opacity-75">Atelier Vue.js</p>
          </div>
        </div>
        
        <div class="flex gap-4">
          <!-- Bouton Panier -->
          <button @click="showCart = !showCart" class="px-4 py-2 border rounded hover:bg-opacity-10 flex items-center gap-2">
            <i class="fas fa-shopping-cart"></i> 
            <span v-if="cart.length > 0" class="bg-red-500 text-white px-2 rounded-full text-xs">
              {{ cart.length }}
            </span>
          </button>

          <!-- Bouton Favoris -->
          <button @click="showFavorites = !showFavorites" class="px-4 py-2 border rounded hover:bg-opacity-10 flex items-center gap-2">
            <i class="fas fa-heart text-red-500"></i>
            <span class="hidden sm:inline">Favoris</span>
            <span v-if="favorites.length > 0" class="bg-red-500 text-white px-2 rounded-full text-xs">
              {{ favorites.length }}
            </span>
          </button>

          <!-- Bouton Thème -->
          <button @click="toggleTheme" class="px-4 py-2 border rounded hover:bg-opacity-10">
            <i :class="['fas', isDark ? 'fa-sun' : 'fa-moon']"></i>
          </button>
        </div>
      </div>
    </header>

    <main class="max-w-6xl mx-auto p-4">
      <!-- 
        Affichage des Favoris
        Même style que le panier pour la cohérence
      -->
      <div v-if="showFavorites" class="mb-6 p-4 border rounded" :class="isDark ? 'bg-slate-800 border-slate-700' : 'bg-gray-50 border-gray-200'">
        <h2 class="text-xl font-bold mb-4">Mes Favoris</h2>
        
        <div v-if="favorites.length === 0">Aucun favori pour le moment.</div>
        
        <div v-else>
          <div v-for="product in favorites" :key="product.id" class="flex justify-between items-center py-2 border-b" :class="isDark ? 'border-slate-700' : 'border-gray-200'">
            <span>{{ product.name }}</span>
            <div class="flex items-center gap-4">
              <span class="font-bold">{{ product.price.toFixed(2) }} €</span>
              <button @click="toggleFavorite(product.id)" class="text-red-500 hover:text-red-700" title="Retirer">
                <i class="fas fa-times"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Filtres -->
      <div class="flex flex-wrap gap-4 mb-6 justify-between items-center p-4 rounded border" :class="isDark ? 'bg-slate-800 border-slate-700' : 'bg-gray-50 border-gray-200'">
        <div class="flex gap-4 flex-wrap">
          <select v-model="categoryFilter" class="p-2 border rounded text-black">
            <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
          </select>

          <input 
            v-model="searchQuery" 
            type="text" 
            placeholder="Rechercher..." 
            class="p-2 border rounded text-black"
          >
        </div>

        <button @click="showForm = true" class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Ajouter un produit
        </button>
      </div>

      <!-- 
        Affichage du Panier (Conditionnel v-if)
        Simple liste des articles ajoutés
      -->
      <div v-if="showCart" class="mb-6 p-4 border rounded" :class="isDark ? 'bg-slate-800 border-slate-700' : 'bg-gray-50 border-gray-200'">
        <h2 class="text-xl font-bold mb-4">Mon Panier</h2>
        <div v-if="cart.length === 0">Le panier est vide.</div>
        <div v-else>
          <div v-for="item in cart" :key="item.id" class="flex justify-between items-center py-2 border-b" :class="isDark ? 'border-slate-700' : 'border-gray-200'">
            <span>{{ item.name }} (x{{ item.quantity }})</span>
            <div class="flex items-center gap-4">
              <span>{{ (item.price * item.quantity).toFixed(2) }} €</span>
              <button @click="removeFromCart(item.id)" class="text-red-500">
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </div>
          <div class="mt-4 text-right font-bold text-xl">
            Total : {{ totalPrice.toFixed(2) }} €
          </div>
        </div>
      </div>

      <!-- 
        Liste des produits (Grille responsive)
        Utilisation de v-for pour boucler sur les produits filtrés
      -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <ProductCard
          v-for="product in filteredProducts"
          :key="product.id"
          :product="product"
          :is-selected="selectedIds.includes(product.id)"
          :is-favorite="favorites.some(f => f.id === product.id)"
          :is-in-cart="cart.some(c => c.id === product.id)"
          :dark="isDark"
          @select="handleSelect"
          @delete="handleDelete"
          @show-detail="setDetailProduct"
          @add-to-cart="addToCart"
          @toggle-favorite="toggleFavorite"
        />
      </div>

      <!-- Message si aucun résultat -->
      <div v-if="filteredProducts.length === 0" class="text-center py-10 opacity-50">
        Aucun produit ne correspond à votre recherche.
      </div>
    </main>

    <!-- 
      Modales (Composants enfants)
      Communication via props et events ($emit)
    -->
    <ProductForm v-if="showForm" :dark="isDark" @add="handleAdd" @close="showForm = false" />
    <ProductDetail v-if="detailProduct" :product="detailProduct" :dark="isDark" @close="detailProduct = null" @add-to-cart="addToCart" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import type { Product } from '@/types/Product'
import { initialProducts, categories } from '@/data/products'
import ProductCard from '@/components/ProductCard.vue'
import ProductForm from '@/components/ProductForm.vue'
import ProductDetail from '@/components/ProductDetail.vue'

// --- ÉTAT (DATA) ---
// Utilisation de ref() pour rendre les variables réactives
const products = ref<Product[]>(initialProducts)
const selectedIds = ref<number[]>([])
const categoryFilter = ref('Tous')
const searchQuery = ref('')
const showForm = ref(false)
const detailProduct = ref<Product | null>(null)
const showCart = ref(false)
const showFavorites = ref(false)
const isDark = ref(false)

// Interface locale pour le panier
interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
}

const cart = ref<CartItem[]>([])
const favorites = ref<Product[]>([])

// --- CYCLE DE VIE (HOOKS) ---
// onMounted est appelé quand le composant est prêt
onMounted(() => {
  // Récupération des préférences utilisateur (localStorage)
  const savedDark = localStorage.getItem('theme')
  if (savedDark) isDark.value = JSON.parse(savedDark)

  const savedCart = localStorage.getItem('cart')
  if (savedCart) cart.value = JSON.parse(savedCart)
})

// --- COMPUTED PROPERTIES ---
// Les computed se mettent à jour automatiquement quand leurs dépendances changent
const filteredProducts = computed(() => {
  let result = products.value

  // Filtre par catégorie
  if (categoryFilter.value !== 'Tous') {
    result = result.filter(p => p.category === categoryFilter.value)
  }

  // Filtre par recherche (insensible à la casse)
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(p => p.name.toLowerCase().includes(query))
  }

  return result
})

const totalPrice = computed(() => {
  return cart.value.reduce((sum, item) => sum + (item.price * item.quantity), 0)
})

// --- MÉTHODES ---

// Gestion de la sélection multiple
const handleSelect = (id: number) => {
  const idx = selectedIds.value.indexOf(id)
  if (idx > -1) {
    selectedIds.value.splice(idx, 1) // Désélectionner
  } else {
    selectedIds.value.push(id) // Sélectionner
  }
}

// Suppression d'un produit
const handleDelete = (id: number) => {
  if (confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
    products.value = products.value.filter(p => p.id !== id)
    selectedIds.value = selectedIds.value.filter(i => i !== id)
  }
}

// Ajout d'un nouveau produit
const handleAdd = (product: Omit<Product, 'id'>) => {
  // Génération d'un ID unique simple (max ID + 1)
  const newId = Math.max(...products.value.map(p => p.id), 0) + 1
  products.value.push({ ...product, id: newId })
  showForm.value = false
}

// Affichage du détail (Modal)
const setDetailProduct = (product: Product) => {
  detailProduct.value = product
}

// Gestion du Panier
const addToCart = (product: Product) => {
  const existing = cart.value.find(c => c.id === product.id)
  if (existing) {
    existing.quantity++
  } else {
    cart.value.push({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1
    })
  }
  saveToCart()
}

const removeFromCart = (id: number) => {
  cart.value = cart.value.filter(c => c.id !== id)
  saveToCart()
}

// Gestion des Favoris
const toggleFavorite = (id: number) => {
  const product = products.value.find(p => p.id === id)
  if (!product) return

  const idx = favorites.value.findIndex(f => f.id === id)
  if (idx > -1) {
    favorites.value.splice(idx, 1)
  } else {
    favorites.value.push(product)
  }
}

// Gestion du Thème
const toggleTheme = () => {
  isDark.value = !isDark.value
  saveToDarkMode()
}

// Persistance des données
const saveToDarkMode = () => localStorage.setItem('theme', JSON.stringify(isDark.value))
const saveToCart = () => localStorage.setItem('cart', JSON.stringify(cart.value))

</script>
