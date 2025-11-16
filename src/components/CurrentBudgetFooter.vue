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
</template>

<script setup>
import { ref } from 'vue';

const splitterModel = ref(50)
</script>