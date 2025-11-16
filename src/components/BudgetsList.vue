<template>
    <q-list>
        <q-item clickable @click="selectBudget({ name: i.name, budget: i.budget })" v-for="i in budgets" :key="i.key"
            class="bg-reen-13 full-width">
            <q-card class="full-width no-wrap">
                <q-card-actions align="between" class="q-pa-none">
                    <span class="q-ml-md" style="overflow-x: hidden; text-overflow: ellipsis;">
                        {{ i.name }}
                        <q-icon name="star" size="xs" color="yellow-5" />
                    </span>
                    <q-card-actions align="between" class="q-pa-none" style="box-sizing: border-box;">
                        <p class="text-green-5 q-mr-md q-mt-md"><b>+ $ {{ nf.format(i.amount) }}</b></p>
                        <q-separator vertical :inset="false" />
                        <q-btn flat icon="more_vert" color="primary" style="height: 1.5em;"></q-btn>
                    </q-card-actions>
                </q-card-actions>
            </q-card>
        </q-item>
    </q-list>
</template>

<script setup>
import { useBudgetStore } from 'src/stores/budget-store';

const { budgets, selectBudget } = useBudgetStore()

const nf = Intl.NumberFormat()
</script>
