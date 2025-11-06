<template>
  <q-page :class="{ 'q-pa-md': q.screen.gt.xs }">
    <div class="row q-col-gutter-md inherit-height">
      <div class="col-12 col-md-5 inherit-height">
        <q-layout view="hHh lpR fFf" container class="layouts shadow-4">

          <q-header class="bg-primary text-white">
            <q-toolbar>
              <q-btn dense flat round icon="menu" @click="toggleLeftDrawer" />

              <q-toolbar-title class="text-center">
                Budgets
              </q-toolbar-title>
            </q-toolbar>
          </q-header>

          <q-drawer show-if-above v-model="leftDrawerOpen" side="left" bordered>
            <!-- drawer content -->
          </q-drawer>

          <q-page-container class="bg-grey-4">
            <q-page>
              <q-list>
                <q-item v-for="i in budgets" :key="i.key" class="bg-reen-13 full-width">
                  <q-card class="full-width no-wrap">
                    <q-card-actions align="between" class="q-pa-none">
                      <span class="q-ml-md">{{ i.name }}
                        <q-icon name="star" size="xs" color="yellow-5" />
                      </span>
                      <q-card-actions align="between" class="q-pa-none" style="box-sizing: border-box;">
                        <p class="text-green-5 q-mr-md q-mt-md"><b>+ $ {{ i.amount }}</b></p>
                        <q-separator vertical :inset="false" />
                        <q-btn flat icon="more_vert" color="primary" style="height: 1.5em;"></q-btn>
                      </q-card-actions>
                    </q-card-actions>
                  </q-card>
                </q-item>
              </q-list>
            </q-page>
          </q-page-container>

          <q-footer elevated class="bg-white text-black">
            <div class="q-mx-md">
              <q-btn unelevated rounded color="primary" no-caps class="q-my-md full-width" label="Add Budget" />
            </div>
            <q-separator :inset="false" />
            <div class="row justify-between q-px-md">
              <p class="text-subtitle1">All Budgets Balance:</p>
              <p class="text-h6 text-green-5"><b>+ $200</b></p>
            </div>
          </q-footer>

        </q-layout>
      </div>
      <div class="inherit-height gt-sm col-md-7">
        <q-layout view="hHh lpR fFf" container class="layouts shadow-4">

          <q-header class="bg-primary text-white">
            <q-toolbar>
              <q-btn dense flat round icon="menu" @click="toggleLeftDrawer" />

              <q-toolbar-title class="text-center">
                March
              </q-toolbar-title>
            </q-toolbar>
          </q-header>

          <q-drawer show-if-above v-model="leftDrawerOpen" side="left" bordered>
            <!-- drawer content -->
          </q-drawer>

          <q-page-container class="bg-grey-4">
            <q-page>
              <q-list bordered separator class="bg-white">
                <q-item clickable v-ripple dense v-for="i in 5" :key="i">
                  <q-item-section>
                    <b class="text-positive">{{ label }}</b>
                    <q-popup-edit v-model="label" auto-save v-slot="scope">
                      <q-input v-model="scope.value" dense autofocus counter @keyup.enter="scope.set" />
                    </q-popup-edit>
                  </q-item-section>
                  <q-item-section>
                    <b class="text-positive">+ Ksh {{ label2 }}</b>
                    <q-popup-edit v-model="label2" auto-save v-slot="scope">
                      <q-input v-model="scope.value" dense autofocus counter @keyup.enter="scope.set" />
                    </q-popup-edit>
                  </q-item-section>
                  <q-separator vertical :inset="false" />
                  <q-item-section style="max-width: 60px;" class="q-pl-sm text-primary">
                    <b>{{ useFormatDate(date) }}</b>
                    <q-popup-edit v-model="date" auto-save v-slot="scope" class="q-pa-none">
                      <q-date color="primary" v-model="scope.value" minimal />
                    </q-popup-edit>
                  </q-item-section>
                  <q-separator vertical :inset="false" />
                  <q-item-section style="max-width: 20px;" class="q-pa-none">
                    <q-btn dense flat color="primary" icon="more_vert" style="height: 1.5em;"></q-btn>
                  </q-item-section>
                </q-item>

              </q-list>
            </q-page>
          </q-page-container>

          <q-footer elevated class="bg-white text-black">
            <div class="row q-col-gutter-sm no-wrap q-px-md q-py-sm">
              <div class="col">
                <q-btn unelevated rounded no-caps label="Add Income" color="positive" class="full-width" />
              </div>
              <div class="col">
                <q-btn unelevated rounded no-caps label="Add Expense" color="negative" class="full-width" />
              </div>
            </div>
            <q-separator :inset="false" />
            <div>
              <q-splitter v-model="splitterModel">

                <template v-slot:before>
                  <div class="row q-pt-sm q-px-md" style="line-height: 0;">
                    <div class="col text-grey-7">
                      <p>Income</p>
                      <p>Expenses</p>
                      <p>Paid</p>
                    </div>
                    <div class="col self-end">
                      <p class="text-bold text-positive">+ Ksh 3000</p>
                      <p class="text-bold text-negative">+ Ksh 50000</p>
                      <p class="text-bold text-grey-7">- Ksh 25000</p>
                    </div>
                  </div>
                </template>

                <template v-slot:after>
                  <div>
                    <div class="text-grey-7 text-bold">Balance</div>
                    <div class="text-h5 text-bold text-positive">+ Ksh 500000</div>
                  </div>
                </template>

              </q-splitter>
            </div>
          </q-footer>

        </q-layout>
      </div>
    </div>
  </q-page>
</template>

<script>
import { reactive, ref } from 'vue'
import { useFormatDate } from '../compossables/useFormatDate'
import { useQuasar } from 'quasar';

export default {
  setup() {
    const leftDrawerOpen = ref(false)
    const splitterModel = ref(50)

    const q = useQuasar()

    const label = ref('Salary')
    const label2 = ref(50000)
    const date = ref(new Date())

    const budgets = reactive([{
      key: 1,
      name: 'January',
      amount: 65000
    },
    {
      key: 2,
      name: 'February',
      amount: 8000
    },
    {
      key: 3,
      name: 'March',
      amount: 2264340
    },
    {
      key: 4,
      name: 'April',
      amount: 603
    },
    {
      key: 5,
      name: 'May',
      amount: 906200
    },
    {
      key: 6,
      name: 'June',
      amount: 30400
    },
    {
      key: 7,
      name: 'July',
      amount: 104045
    },
    {
      key: 8,
      name: 'August',
      amount: 7300
    }])

    return {
      q,
      useFormatDate,
      leftDrawerOpen,
      splitterModel,
      date,
      label,
      label2,
      budgets,
      toggleLeftDrawer() {
        leftDrawerOpen.value = !leftDrawerOpen.value
      }
    }
  }
}
</script>

<style lang="sass">
.layouts
  min-height: 95vh
  border-radius: 10px
  border: 1px solid grey
  overflow: hidden

@media screen and (max-width: 600px)
  .layouts
    min-height: calc(100vh - 80px)
   
.absolute-full
  right: 0 !important


.gutter-container
  min-height: inherit
  border: 1px solid green

.inhrit-height
  min-height: inherit

// .absolute-full
//   right: 0px !important
</style>
