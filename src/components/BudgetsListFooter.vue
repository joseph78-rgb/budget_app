<template>
    <div class="q-mx-md">
        <q-btn unelevated rounded color="primary" padding="sm" no-caps class="q-my-sm full-width" label="Add Budget" />
    </div>
    <q-separator :inset="false" />
    <div class="row justify-between q-px-md q-pb-sm">
        <p class="text-subtitle1">All Budgets Balance:</p>
        <p class="text-h6" :class="getBudgetsTotals < 0 ? 'text-negative' : 'text-positive'"><b>
                {{ getBudgetsTotals < 0 ? '-' : '+' }} Ksh{{ nf.format(Math.abs(getBudgetsTotals)) }}</b>
        </p>
    </div>
</template>

<script setup>
import { storeToRefs } from 'pinia';
import { useBudgetStore } from 'src/stores/budget-store';

const budgetStore = useBudgetStore()
const nf = Intl.NumberFormat()

const { getBudgetsTotals } = storeToRefs(budgetStore)
</script>