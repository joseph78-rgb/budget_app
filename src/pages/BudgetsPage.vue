<template>
  <q-page :class="{ 'q-pa-md': q.screen.gt.xs }" style="overflow: hidden;">
    <div class="row q-col-gutter-md inherit-height">
      <div class="col-12 col-md-5 inherit-height">
        <q-layout view="hHh lpR fFf" container class="layouts shadow-4 remove-vertical-scrolls">

          <q-header class="bg-primary text-white">
            <q-toolbar>
              <q-toolbar-title class="text-center">
                {{ budgetsListTitle }}
              </q-toolbar-title>

              <q-btn dense flat round icon="menu" @click="leftDrawerOpen = !leftDrawerOpen" />
            </q-toolbar>
          </q-header>

          <q-drawer show-if-above v-model="leftDrawerOpen" side="right" bordered>
            <!-- drawer content -->
          </q-drawer>

          <q-page-container class="bg-grey-4">
            <router-view v-slot="{ Component }">
              <keep-alive>
                <component :is="Component" />
              </keep-alive>
            </router-view>
          </q-page-container>

          <q-footer elevated class="bg-white text-black">
            <component :is="nestedRouteFooter" />
          </q-footer>

        </q-layout>
      </div>
      <div class="inherit-height gt-sm col-md-7">
        <q-layout view="hHh lpR fFf" container class="layouts shadow-4 remove-vertical-scrolls">

          <q-header class="bg-primary text-white">
            <q-toolbar>
              <q-toolbar-title class="text-center">
                {{ selectedBudgetName }}
              </q-toolbar-title>

              <q-btn dense flat round icon="menu" @click="leftDrawerOpen = !leftDrawerOpen" />
            </q-toolbar>
          </q-header>

          <q-drawer show-if-above v-model="leftDrawerOpen" side="right" bordered>
            <!-- drawer content -->
          </q-drawer>

          <q-page-container class="bg-grey-4">
            <q-page>
              <current-budget />
            </q-page>
          </q-page-container>

          <q-footer v-if="selectedBudget.length" elevated class="bg-white text-black add-vertical-scrolls">
            <current-budget-footer />
          </q-footer>

        </q-layout>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { markRaw, ref, watchEffect } from 'vue'
import CurrentBudget from 'src/components/CurrentBudget.vue';
import CurrentBudgetFooter from 'src/components/CurrentBudgetFooter.vue';
import BudgetsListFooter from 'src/components/BudgetsListFooter.vue';
import { useRouterStore } from 'src/stores/router-store';
import { useBudgetStore } from 'src/stores/budget-store';
import { useQuasar } from 'quasar';
import { storeToRefs } from 'pinia';
import { useRoute, useRouter } from 'vue-router';


const budgetStore = useBudgetStore()
const routerStore = useRouterStore()
const { selectedBudgetName, selectedBudget } = storeToRefs(budgetStore)
const { nestedBudgetRoute } = storeToRefs(routerStore)

const leftDrawerOpen = ref(false)

const q = useQuasar()
const router = useRouter()
const route = useRoute()

const budgetsListTitle = ref('Budgets')
var nestedRouteFooter = ref(markRaw(BudgetsListFooter))
var oldSelectedBudget = selectedBudget.value.length
var oldRoute = route.name
var oldWidth = q.screen.width

watchEffect(() => {
  //fire while in navigation anywhere away from this route
  if (!route.name.includes('budget') && !oldRoute.includes('budget'))
    return

  //fire only when navigating away from this parent route
  if (!route.name.includes('budget') && oldRoute.includes('budget')) {
    nestedBudgetRoute.value = oldRoute
    oldRoute = route.name
    return
  }

  if (q.screen.width < 1024 && selectedBudget.value.length) {
    if (route.name != 'budget') {
      if (oldWidth == q.screen.width && oldSelectedBudget) {
        nestedRouteFooter.value = markRaw(BudgetsListFooter)
        budgetsListTitle.value = 'Budgets'
        selectedBudget.value = []
        selectedBudgetName.value = ''
      } else {
        nestedRouteFooter.value = markRaw(CurrentBudgetFooter)
        router.push({ name: 'budget' })
        budgetsListTitle.value = selectedBudgetName.value
      }
    }
  }
  else {
    nestedRouteFooter.value = markRaw(BudgetsListFooter)
    if (route.name != 'budgets-list') {
      router.push({ name: 'budgets-list' })
      budgetsListTitle.value = 'Budgets'
    }
  }
  oldSelectedBudget = selectedBudget.value.length
  oldWidth = q.screen.width
  oldRoute = route.name
})

</script>

<style lang="scss" scoped>
.layouts {
  min-height: 94vh;
  border-radius: 10px;
  overflow: hidden;
}

@media screen and (max-width: 599px) {
  .layouts {
    min-height: calc(100vh - 73px);
    border-radius: 0px;
  }

  .q-page {
    padding: 0;
  }
}
</style>

// .absolute-full
// right: 0px !important
