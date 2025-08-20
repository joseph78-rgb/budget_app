<template>
  <q-footer class="bg-primary text-white">
    <q-tabs v-model="tab" class="text-white">
      <q-tab name="budget" icon="account_balance_wallet" label="Budget" />
      <q-tab name="starred" icon="star" label="Starred" />
      <q-tab name="settings" icon="settings" label="Settings" />
      <q-tab name="account" icon="account_circle" label="Account" />
    </q-tabs>
  </q-footer>
</template>

<script setup>
import { ref } from 'vue'
const tab = ref('budget')
</script>
