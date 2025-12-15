<template>
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" @click.self="$emit('close')">
    <div class="rounded-lg overflow-hidden w-full max-w-2xl shadow-xl flex flex-col md:flex-row" :class="dark ? 'bg-slate-800 text-white' : 'bg-white text-black'">
      
      <!-- Image (Simple) -->
      <div class="w-full md:w-1/2 h-64 md:h-auto bg-gray-100 relative">
        <img 
          v-if="product.image" 
          :src="product.image" 
          :alt="product.name"
          class="w-full h-full object-cover"
        />
        <div v-else class="w-full h-full flex items-center justify-center text-gray-400">
          <i class="fas fa-image text-6xl"></i>
        </div>
      </div>

      <!-- Contenu (Standard) -->
      <div class="w-full md:w-1/2 p-6 flex flex-col">
        <div class="flex justify-between items-start mb-4">
          <div>
            <h2 class="text-2xl font-bold">{{ product.name }}</h2>
            <p class="text-sm opacity-75">{{ product.category }}</p>
          </div>
          <button @click="$emit('close')" class="text-gray-400 hover:text-gray-600">
            <i class="fas fa-times text-xl"></i>
          </button>
        </div>

        <div class="flex-1 space-y-4">
          <p :class="['text-3xl font-bold', product.price > 100 ? 'text-red-500' : 'text-green-600']">
            {{ product.price.toFixed(2) }}€
          </p>

          <div class="flex items-center gap-2">
            <span :class="['px-3 py-1 rounded-full text-sm font-bold', product.stock > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800']">
              {{ product.stock > 0 ? `${product.stock} en stock` : 'Rupture de stock' }}
            </span>
            <span v-if="product.promo" class="px-3 py-1 bg-red-600 text-white text-sm rounded-full font-bold">
              PROMO
            </span>
          </div>

          <p class="text-sm leading-relaxed opacity-80">
            Description du produit : Lorem ipsum dolor sit amet, consectetur adipiscing elit. C'est un super produit pour votre setup.
          </p>
        </div>

        <div class="mt-6 pt-6 border-t border-gray-200">
          <button
            v-if="product.stock > 0"
            @click="$emit('add-to-cart', product)"
            class="w-full py-3 bg-blue-600 text-white rounded hover:bg-blue-700 font-bold transition mb-2"
          >
            Ajouter au panier
          </button>
          <button
            @click="$emit('close')"
            class="w-full py-3 border rounded hover:bg-gray-100 transition" :class="dark ? 'border-slate-600 hover:bg-slate-700' : 'border-gray-300'"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '@/types/Product'

defineProps<{
  product: Product
  dark: boolean
}>()

defineEmits<{
  close: []
  'add-to-cart': [product: Product]
}>()
</script>
