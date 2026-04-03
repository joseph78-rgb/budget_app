<template>
  <div>
    <q-layout view="hhh Lpr Fff" q-mini-drawer-hide class="bg-teal-6">

      <q-drawer v-model="drawer" :width="200" :overlay="false" :behavior="$q.screen.width < 600 ? 'mobile' : 'desktop'"
        class="bg-teal-6 text-grey-5">

        <q-scroll-area class="fit">
          <q-list padding class="menu-list">
            <q-item :active="$route.name.includes('budget')" clickable v-ripple
              :to="{ name: routerStore.nestedBudgetRoute }">
              <q-item-section avatar>
                <q-icon name="account_balance_wallet" />
              </q-item-section>

              <q-item-section>
                Budget
              </q-item-section>
            </q-item>

            <q-item :active="$route.name == 'starred'" clickable v-ripple to="/starred">
              <q-item-section avatar>
                <q-icon name="star" />
              </q-item-section>

              <q-item-section>
                Starred
              </q-item-section>
            </q-item>

            <q-item :active="$route.name.includes('settings')" clickable v-ripple
              :to="{ name: routerStore.nestedSettingsRoute }">
              <q-item-section avatar>
                <q-icon name="settings" />
              </q-item-section>

              <q-item-section>
                Settings
              </q-item-section>
            </q-item>

            <q-item>
              <q-item-section avatar>
                <q-icon name="account_circle" />
              </q-item-section>

              <q-item-section>
                Account
              </q-item-section>
            </q-item>
          </q-list>
        </q-scroll-area>
      </q-drawer>

      <q-page-container>
        <router-view v-slot="{ Component }">
          <keep-alive>
            <component :is="Component" />
          </keep-alive>
        </router-view>
      </q-page-container>

      <q-footer elevated class="lt-sm">
        <PageFooter />
      </q-footer>
    </q-layout>
  </div>
</template>


<script setup>

import PageFooter from 'src/components/PageFooter.vue';
import { useRouterStore } from 'src/stores/router-store';
import { ref, watch } from 'vue'
import { useQuasar } from 'quasar'

const routerStore = useRouterStore()
const $q = useQuasar()
const drawer = ref($q.screen.width >= 600)

watch(() => $q.screen.width, (width) => {
  drawer.value = width >= 600
})
</script>

<style lang="sass" scoped>
.menu-list .q-item
  border-radius: 0 32px 32px 0

.q-router-link--active
  color: white

</style>
