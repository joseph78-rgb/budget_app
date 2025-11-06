<template>
  <div>
    <q-layout view="hhh Lpr Fff" q-mini-drawer-hide class="bg-teal-6">

      <q-drawer v-model="drawer" show-if-above :width="200" :breakpoint="599" :overlay="false"
        class="bg-teal-6 text-grey-5">
        <q-scroll-area class="fit">
          <q-list padding class="menu-list">
            <q-item clickable v-ripple>
              <q-item-section avatar>
                <q-icon name="account_balance_wallet" />
              </q-item-section>

              <q-item-section>
                Budget
              </q-item-section>
            </q-item>

            <q-item active clickable v-ripple>
              <q-item-section avatar>
                <q-icon name="star" />
              </q-item-section>

              <q-item-section>
                Starred
              </q-item-section>
            </q-item>

            <q-item clickable v-ripple>
              <q-item-section avatar>
                <q-icon name="settings" />
              </q-item-section>

              <q-item-section>
                Settings
              </q-item-section>
            </q-item>

            <q-item clickable v-ripple>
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
        <router-view />
      </q-page-container>

      <q-footer elevated class="lt-sm">
        <PageFooter />
      </q-footer>
    </q-layout>
  </div>
</template>

<script setup>
import { useQuasar } from 'quasar';
import PageFooter from 'src/components/PageFooter.vue';
import { computed } from 'vue';

const $q = useQuasar()
const drawer = computed(() => $q.screen.gt.xs)
</script>

<style lang="sass" scoped>
.menu-list .q-item
  border-radius: 0 32px 32px 0

.q-router-link--active
  color: white

</style>
