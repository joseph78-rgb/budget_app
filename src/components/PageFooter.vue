<template>
  <q-footer class="bg-primary">
    <q-tabs v-model="tab" class="text-grey-5">
      <q-route-tab :to="{ name: routerStore.nestedBudgetRoute }" name="budgets" icon="account_balance_wallet"
        label="Budgets" />
      <q-route-tab to="/starred" name="starred" icon="star" label="Starred" />
      <q-route-tab to="/settings" name="settings" icon="settings" label="Settings" />
      <q-tab name="account" icon="account_circle" label="Account" />
    </q-tabs>
  </q-footer>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router';
import { useRouterStore } from 'src/stores/router-store';

const route = useRoute()
const tab = ref(route.name)
const routerStore = useRouterStore()
</script>

<style scoped lang="scss">
.q-router-link--active {
  color: white;
}
</style>
