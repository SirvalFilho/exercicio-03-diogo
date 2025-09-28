import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useShoppingCarStore = defineStore('shoppingCar', () => {
  const shoppingCar = ref([])
  const getShoppoingCar = computed(() => shoppingCar.value)
  function addProduct(product) {
    let item = shoppingCar.value.find((item) => {
        return item.product._id == product._id
    });
    if(item) {
        item.quantity ++;
        item.total = item.quantity * product.price;
        let items = shoppingCar.value.filter((item) => {
            item.product._id != product._id
        });
        shoppingCar.value = items;
    } else {
        item = {
            quantity: 1,
            product: product,
            total: product.price
        }
    }
    shoppingCar.value.push(item);
  }

  return { shoppingCar, getShoppoingCar, addProduct }
})
