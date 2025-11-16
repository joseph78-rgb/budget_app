<template>
    <q-list v-if="selectedBudget.length" bordered separator>
        <q-item dense v-for="budget in selectedBudget" :key="budget.id">
            <q-item-section class="relative-position">
                <div class="full-width bg-white row items-center items no-select"
                    style="z-index: 10; border-right: solid grey 1px;" v-touch-swipe.mouse.right.left="handleSwipe"
                    :data-id="budget.id">
                    <div class="col-5" style="flex-grow: 3;">
                        <b class="text-positive q-ml-md">{{ budget.name }}</b>
                        <q-popup-edit v-model="budget.name" auto-save v-slot="scope">
                            <q-input v-model="scope.value" dense autofocus counter @keyup.enter="scope.set" />
                        </q-popup-edit>
                    </div>
                    <div class="col-4" style="flex-grow: 3;">
                        <b :class="budget.type === 'income' ? 'text-positive' : 'text-negative'" @touchstart.stop
                            @mousedown.stop>
                            {{ budget.type === 'expense' ? '-' : '+' }} Ksh {{ nf.format(budget.amout) }}</b>
                        <q-popup-edit v-model="budget.amout" auto-save v-slot="scope">
                            <q-input v-model="scope.value" dense autofocus counter @keyup.enter="scope.set" />
                        </q-popup-edit>
                    </div>
                    <q-separator vertical :inset="false" />
                    <div style="flex-basis: 60px; flex-grow: 0;" class="q-pl-sm text-primary col">
                        <b @touchstart.stop @mousedown.stop>{{ useFormatDate(budget.date) }}</b>
                        <q-popup-edit v-model="budget.date" auto-save v-slot="scope" class="q-pa-none">
                            <q-date color="primary" v-model="scope.value" minimal />
                        </q-popup-edit>
                    </div>
                    <q-separator vertical :inset="false" />
                    <div style="flex-basis: 25px; flex-grow: 1;" class="q-pa-none col" @touchstart.stop @mousedown.stop>
                        <q-btn flat dense color="primary" icon="more_vert" style="height: 1.5em;"></q-btn>
                    </div>
                </div>
                <div dense class="full-width justify-end flex absolute q-pa-none bg-grey-4"
                    style="z-index: 5; height: 40px;" @touchstart.stop @mousedown.stop>
                    <div v-for="{ name, icon } in actionButtons" :key="name" style="padding: 0; line-height: 0;"
                        class="text-center q-mx-sm">
                        <q-icon size="xs" :name="icon" :color="icon == 'o_delete' ? 'negative' : 'dark'" />
                        <p class="text-caption" :class="name == 'Delete' ? 'text-negative' : 'text-dark'">{{ name }}</p>
                    </div>

                </div>
            </q-item-section>
        </q-item>
    </q-list>
    <div v-else class="inhrit-height flex justify-center items-center">
        <div class="text-center">
            <q-icon size="xl" color="grey-7" name="account_balance_wallet" />
            <p class="text-grey-7">No Budgets Yet</p>
        </div>
    </div>
</template>

<script setup>
import { useFormatDate } from '../compossables/useFormatDate'
import { useBudgetStore } from 'src/stores/budget-store';
import { storeToRefs } from 'pinia';

const budgetStore = useBudgetStore()
const { selectedBudget } = storeToRefs(budgetStore)

const nf = Intl.NumberFormat()
var lastTarget = null;

const actionButtons = [
    {
        name: 'Copy',
        icon: 'content_copy'
    },
    {
        name: 'Move',
        icon: 'content_paste_go'
    },
    {
        name: 'Paid',
        icon: 'far fa-check-square'
        // fas fa-check-square
    },
    {
        name: 'Star',
        icon: 'far fa-star'
    },
    {
        name: 'Delete',
        icon: 'o_delete'
    }
]

function handleSwipe({ evt, ...newInfo }) {
    let target = null
    let targetId = null

    if ((targetId = evt.target.getAttribute('data-id')))
        target = evt.target
    else if ((targetId = evt.target.parentNode.getAttribute('data-id')))
        target = evt.target.parentNode

    if (!targetId) {
        console.log('no targer ID')
        return
    }

    //avoids sliding the same direction twice
    if (lastTarget?.direction == newInfo.direction && lastTarget?.targetId == targetId)
        return

    if (lastTarget?.targetId && lastTarget?.targetId != targetId)
        lastTarget.target.classList.remove('slide')

    if (newInfo.direction == 'left')
        target.classList.add('slide')

    if (newInfo.direction == 'right')
        target.classList.remove('slide')

    let targetInfo = { targetId, target, direction: newInfo.direction }

    lastTarget = targetInfo
}
</script>

<style scoped>
.items {
    transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.items.slide {
    transform: translateX(-220px);
}

.no-select {
    user-select: none;
    -webkit-user-select: none;
    -ms-user-select: none;
}
</style>