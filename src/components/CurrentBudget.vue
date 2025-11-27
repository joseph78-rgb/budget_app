<template>
    <q-list v-if="selectedBudget.length" bordered separator>
        <q-item dense v-for="budget in selectedBudget" :key="budget.id" draggable="true"
            @dragstart="e => e.dataTransfer?.setDragImage(e.target, 0, 0)" @dragend="dragging = false">
            <q-item-section class="relative-position">
                <div class="full-width bg-white row items-center items no-select"
                    :class="[{ 'slide': select?.swipedElement == budget.id }, dragging]"
                    style="z-index: 10; border-right: solid grey 1px;"
                    v-touch-pan.horizontal.prevent.mouse.capture="e => handlePan(e, budget.id)">
                    <div class="col-5" style="flex-grow: 3;">
                        <editable-text :class="budget.amount < 0 ? 'text-negative' : 'text-positive'"
                            v-model:input="budget.name" v-model:select="select" :id="budget.id" />
                    </div>
                    <div class="col-4" style="flex-grow: 3;">
                        <editable-text :class="budget.amount < 0 ? 'text-negative' : 'text-positive'"
                            v-model:input="budget.amount" v-model:select="select" :id="budget.id" />
                    </div>
                    <q-separator vertical :inset="false" />
                    <div style="flex-basis: 60px; flex-grow: 0;" class="q-pl-sm text-primary col">
                        <b @touchstart.stop @mousedown.stop>{{ useFormatDate(budget.date) }}</b>
                        <q-popup-edit v-model="budget.date" auto-save v-slot="scope" class="q-pa-none">
                            <q-date color="primary" v-model="scope.value" minimal />
                        </q-popup-edit>
                    </div>
                    <q-separator vertical :inset="false" />
                    <div style="flex-basis: 25px; flex-grow: 1;" class="q-pa-none col">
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
import EditableText from './EditableText.vue';
import { useFormatDate } from '../compossables/useFormatDate'
import { useBudgetStore } from 'src/stores/budget-store';
import { storeToRefs } from 'pinia';
import { ref } from 'vue';


const budgetStore = useBudgetStore()
const { selectedBudget } = storeToRefs(budgetStore)

const select = ref()
const dragging = ref(false);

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
        icon: 'fas fa-trash-alt'
    }
]

function handlePan({ ...newInfo }, key) {
    if (!newInfo.isFinal) return
    if (newInfo.direction == 'left') {
        console.log(key)
        select.value = {
            swipedElement: key
        }
    } else {
        select.value = null
    }
}
</script>

<style scoped lang="scss">
.items {
    transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.items.slide {
    transform: translateX(-220px);
}

.dragging {
    opacity: 0.1;
    background-color: white;
    border: solid black 1px;
}
</style>