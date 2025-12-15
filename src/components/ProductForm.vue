<template>
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
    <div class="rounded p-6 w-full max-w-md" :class="dark ? 'bg-slate-800 text-white' : 'bg-white text-black'">
      <h2 class="text-xl font-bold mb-4">Ajouter un produit</h2>

      <!-- 
        Formulaire avec gestion de l'événement submit
        .prevent évite le rechargement de la page
      -->
      <form @submit.prevent="handleSubmit" class="space-y-4">
        <!-- Champ Nom -->
        <div>
          <label class="block text-sm mb-1">Nom du produit</label>
          <input 
            v-model="name" 
            type="text" 
            required
            class="w-full p-2 border rounded text-black"
          />
        </div>

        <!-- Champ Prix -->
        <div>
          <label class="block text-sm mb-1">Prix (€)</label>
          <input 
            v-model="price" 
            type="number" 
            step="0.01" 
            required
            class="w-full p-2 border rounded text-black"
          />
        </div>

        <!-- Champ Catégorie -->
        <div>
          <label class="block text-sm mb-1">Catégorie</label>
          <select v-model="category" class="w-full p-2 border rounded text-black">
            <option v-for="cat in filteredCategories" :key="cat" :value="cat">{{ cat }}</option>
          </select>
        </div>

        <!-- Champ Image (URL simple) -->
        <div>
          <label class="block text-sm mb-1">URL de l'image (optionnel)</label>
          <input 
            v-model="image" 
            type="url" 
            placeholder="https://..."
            class="w-full p-2 border rounded text-black"
          />
        </div>

        <!-- Champ Stock -->
        <div>
          <label class="block text-sm mb-1">Stock</label>
          <input 
            v-model="stock" 
            type="number" 
            class="w-full p-2 border rounded text-black"
          />
        </div>

        <!-- Checkbox Promo -->
        <div class="flex items-center gap-2">
          <input v-model="promo" type="checkbox" id="promo" />
          <label for="promo">En promotion</label>
        </div>

        <!-- Boutons d'action -->
        <div class="flex gap-2 pt-4">
          <button type="submit" class="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
            Ajouter
          </button>
          <button type="button" @click="$emit('close')" class="flex-1 border py-2 rounded hover:bg-gray-100 text-black">
            Annuler
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import type { Product } from '@/types/Product'
import { categories } from '@/data/products'

defineProps<{
  dark: boolean
}>()

const emit = defineEmits<{
  add: [product: Omit<Product, 'id'>]
  close: []
}>()

// Variables réactives pour les champs du formulaire
const name = ref('')
const price = ref('')
const category = ref('Informatique')
const stock = ref('')
const image = ref('')
const promo = ref(false)

// On filtre "Tous" car on ne peut pas créer un produit dans la catégorie "Tous"
const filteredCategories = computed(() =>
  categories.filter(c => c !== 'Tous')
)

// Soumission du formulaire
const handleSubmit = () => {
  if (!name.value || !price.value) return

  // Émission de l'événement 'add' vers le parent avec les données du nouveau produit
  emit('add', {
    name: name.value,
    price: parseFloat(price.value),
    category: category.value,
    stock: parseInt(stock.value) || 0,
    image: image.value,
    promo: promo.value
  })

  // Réinitialisation des champs
  name.value = ''
  price.value = ''
  category.value = 'Informatique'
  stock.value = ''
  image.value = ''
  promo.value = false
}
</script>
