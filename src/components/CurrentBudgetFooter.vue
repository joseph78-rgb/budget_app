<template>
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
        <q-splitter v-model="splitterModel" :limits="[50, 60]">
            <template v-slot:before>
                <div class="row q-pt-sm q-px-md" style="line-height: 18px;">
                    <div class="col text-grey-7 column justify-around no-wrap" style="overflow: hidden;">
                        <span class="text-bold col">Income</span>
                        <span class="text-bold col">Expenses</span>
                        <span class="text-bold col">Paid</span>
                    </div>
                    <div class="col self-end column justify-around no-wrap">
                        <span class="text-bold text-positive col">+ Ksh {{ nf.format(getTotalIncome) }}</span>
                        <span class="text-bold text-negative col">- Ksh {{ nf.format(Math.abs(getTotalExpense))
                            }}</span>
                        <span class="text-bold text-grey-7 col"> Ksh 25000</span>
                    </div>
                </div>
            </template>

            <template v-slot:after>
                <div class="column items-end q-pr-md">
                    <div class="text-grey-7 text-bold row">Balance</div>
                    <div class="text-h5 text-bold row" :class="getBudgetTotals < 0 ? 'text-negative' : 'text-positive'">
                        {{
                            getBudgetTotals < 0 ? '-' : '+' }} Ksh {{ nf.format(Math.abs(getBudgetTotals)) }}</div>
                    </div>
            </template>

        </q-splitter>
    </div>
</template>

<script setup>
import { useBudgetStore } from 'src/stores/budget-store';
import { storeToRefs } from 'pinia';
import { ref } from 'vue';

const budgetStore = useBudgetStore()
const { getTotalIncome, getTotalExpense, getBudgetTotals } = storeToRefs(budgetStore)

const splitterModel = ref(55)

const nf = Intl.NumberFormat()
</script>