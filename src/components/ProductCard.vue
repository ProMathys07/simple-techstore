<template>
  <!-- 
    Carte Produit
    Utilisation de classes conditionnelles pour le style (bordure, opacité si rupture)
  -->
  <div
    class="border rounded p-4 transition-all hover:shadow-lg"
    :class="[
      isSelected ? 'ring-2 ring-blue-500' : '',
      product.stock === 0 ? 'opacity-60' : '',
      dark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-gray-200'
    ]"
  >
    <!-- Image du produit -->
    <div class="h-48 bg-gray-100 rounded mb-4 overflow-hidden relative">
      <img 
        v-if="product.image" 
        :src="product.image" 
        :alt="product.name"
        class="w-full h-full object-cover"
      />
      <div v-else class="flex items-center justify-center h-full text-gray-400">
        <i class="fas fa-image text-3xl"></i>
      </div>

      <!-- Badge Promo (v-if) -->
      <span v-if="product.promo" class="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
        PROMO
      </span>
    </div>

    <!-- Informations -->
    <div class="mb-4">
      <div class="flex justify-between items-start">
        <h3 class="font-bold text-lg">{{ product.name }}</h3>
        <!-- Bouton Favori -->
        <button @click="$emit('toggle-favorite', product.id)" class="text-xl hover:scale-110 transition">
          <i :class="[isFavorite ? 'fas text-red-500' : 'far text-gray-400', 'fa-heart']"></i>
        </button>
      </div>
      <p class="text-sm opacity-75">{{ product.category }}</p>
    </div>

    <!-- Prix et Stock -->
    <div class="flex justify-between items-center mb-4">
      <!-- Prix avec couleur dynamique (rouge si > 100) -->
      <span :class="['font-bold text-xl', product.price > 100 ? 'text-red-500' : 'text-green-600']">
        {{ product.price.toFixed(2) }} €
      </span>
      
      <!-- État du stock -->
      <span class="text-sm font-medium" :class="product.stock === 0 ? 'text-red-500' : 'text-green-600'">
        {{ product.stock === 0 ? 'Rupture' : `${product.stock} en stock` }}
      </span>
    </div>

    <!-- Actions -->
    <div class="flex gap-2">
      <button 
        @click="$emit('show-detail', product)"
        class="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 text-sm"
      >
        Détail
      </button>
      
      <button 
        v-if="product.stock > 0"
        @click="$emit('add-to-cart', product)"
        class="flex-1 bg-green-600 text-white py-2 rounded hover:bg-green-700 text-sm"
      >
        <i class="fas fa-cart-plus"></i>
      </button>

      <button 
        @click="$emit('delete', product.id)"
        class="px-3 py-2 border border-red-200 text-red-500 rounded hover:bg-red-50"
      >
        <i class="fas fa-trash"></i>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '@/types/Product'

// Définition des Props (données reçues du parent)
defineProps<{
  product: Product
  isSelected: boolean
  isFavorite: boolean
  isInCart: boolean
  dark: boolean
}>()

// Définition des Events (actions envoyées au parent)
defineEmits<{
  select: [id: number]
  delete: [id: number]
  'show-detail': [product: Product]
  'add-to-cart': [product: Product]
  'toggle-favorite': [id: number]
}>()
</script>
