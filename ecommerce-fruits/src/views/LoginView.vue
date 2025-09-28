<script setup>
import BaseHeader from "@/components/headers/BaseHeader.vue";
import { useRouter } from "vue-router";
import { ref } from "vue";

let router = useRouter();

let username = ref("");
let onSubmit = async () => {
  let response = await fetch("http://localhost:3000/users/login", {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify({
      username: username.value,
    }),
  });
  let dados = await response.json();
  localStorage.setItem("user", JSON.stringify(dados));
  router.push("/home");
};
</script>

<template>
  <div>
    <v-row>
      <v-col cols="12" xl="6" md="6" lg="6" class="pl-5">
        <BaseHeader image="src/assets/kissbasket-img.png" />
      </v-col>
      <v-col cols="12" xl="6" md="6" lg="6">
        <v-form @submit.prevent="onSubmit" class="login-form mt-4">
          <h1>What is your firstname?</h1>
          <v-text-field
            v-model="username"
            label="Tomy"
            class="mt-4"
          ></v-text-field>
          <v-btn
            :loading="loading"
            text="Start Ordering"
            type="submit"
            block
          ></v-btn>
        </v-form>
      </v-col>
    </v-row>
  </div>
</template>

<style scoped>
h1 {
  font-size: 20px;
}

input {
  background-color: #f3f1f1;
  border-radius: 10px;
}

.v-field__field {
  border-radius: 10px;
}

.v-btn.v-btn--density-default {
  background-color: #ffa451;
  height: calc(var(--v-btn-height) + 1rem);
  color: #ffffff;
}
</style>
