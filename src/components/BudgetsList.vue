<template>
    <q-list>
        <q-item clickable @click="select(i)" v-for="i in budgets" :key="i.key" v-ripple="false"
            class="no-hover full-width">
            <q-card class="full-width no-wrap" :class="key == i.key && selectedBudget.length ? 'bg-green-2' : ''">
                <q-card-actions align="between" class="q-pa-none no-wrap">
                    <div class="row no-wrap" style="max-width: 50%;">
                        <div class="q-ml-md col-auto" style="text-overflow: ellipsis;
                            white-space: nowrap; overflow-x: hidden">
                            {{ i.name }}
                        </div>
                        <q-icon class="col" name="star" size="xs" color="yellow-5" />
                    </div>
                    <q-card-actions align="between" class="q-pa-none row no-wrap" style="box-sizing: border-box;">
                        <p class="q-mr-sm q-mt-md no-wrap"
                            :class="totals(i.budget) < 0 ? 'text-negative' : 'text-positive'"
                            style="text-overflow: ellipsis; overflow-x: hidden; white-space: nowrap;">
                            <b>{{ totals(i.budget) < 0 ? '-' : '+' }} Ksh {{ nf.format(Math.abs(totals(i.budget)))
                                    }}</b>
                        </p>
                        <q-separator vertical :inset="false" />
                        <q-btn flat icon="more_vert" color="primary" style="height: 1.5em;"></q-btn>
                    </q-card-actions>
                </q-card-actions>
            </q-card>
        </q-item>
    </q-list>
</template>

<script setup>
import { storeToRefs } from 'pinia';
import { useBudgetStore } from 'src/stores/budget-store';
import { ref } from 'vue';

const budgetStore = useBudgetStore()

const { selectedBudget, budgets } = storeToRefs(budgetStore)

const totals = item => budgetStore.getABudgetTotals(item)

var key = ref()

function select(budget) {
    key.value = budget.key
    budgetStore.selectBudget({ name: budget.name, budget: budget.budget })
}

const nf = Intl.NumberFormat()
</script>

<style lang="scss" scoped>
.q-car:hover {

    box-shadow: $grey-4 !important;
}
</style>
