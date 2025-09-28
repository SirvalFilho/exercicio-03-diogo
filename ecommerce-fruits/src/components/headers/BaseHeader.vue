<script setup>
const props = defineProps(["image"]);
</script>

<template>
  <v-row class="d-flex justify-center header">
    <v-col style="height: 100%; width: 100%; max-width: 400px">
      <img :src="props.image" alt="Cesta de frutas" />
      <img
        class="mt-4"
        src="@/assets/basket-shadow-img.png"
        alt="Sombra da frutas"
      />
    </v-col>
  </v-row>
</template>

<style scoped>
.header {
  background-color: #ffa451;
}
</style>
