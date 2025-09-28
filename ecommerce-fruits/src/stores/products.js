import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useProductStore = defineStore('products', () => {
  const products = ref([])
  const list = computed(() => {
    return products
  });
  const byCategory = (category) => {
    return products.value.filter((salad) => {
        return salad.category == category;
    });
  }; 
  async function fetchProducts() {
    const response = await fetch("http://localhost:3000/products");
    const json = await response.json();
    products.value = json;
  }

  return { products, list, byCategory, fetchProducts }
})
