<template>
    <q-list v-if="selectedBudget.length">
        <Sortable :list="selectedBudget" item-key="id" tag="div" :options="sortableOptions" @start="onStart"
            @end="onEnd">
            <template #item="{ element: budget }">
                <q-item dense>
                    <q-item-section class="relative-position">
                        <div class="full-width white-bg row items-center items no-select"
                            :class="{ 'slide': select?.swipedElement == budget.id }"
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
                        <div dense class="full-width justify-end flex absolute q-pa-none "
                            style="z-index: 5; height: 40px;" @touchstart.stop @mousedown.stop>
                            <div v-for="{ name, icon } in actionButtons" :key="name" style="padding: 0; line-height: 0;"
                                class="text-center q-mx-sm">
                                <q-icon size="xs" :name="icon" :color="icon == 'o_delete' ? 'negative' : 'dark'" />
                                <p class="text-caption" :class="name == 'Delete' ? 'text-negative' : 'text-dark'">{{
                                    name }}</p>
                            </div>

                        </div>
                    </q-item-section>
                </q-item>
            </template>
        </Sortable>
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
import { Sortable } from 'sortablejs-vue3';
import { useFormatDate } from '../compossables/useFormatDate'
import { useBudgetStore } from 'src/stores/budget-store';
import { storeToRefs } from 'pinia';
import { ref } from 'vue';

const budgetStore = useBudgetStore()
const { selectedBudget } = storeToRefs(budgetStore)

const select = ref()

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
        select.value = {
            swipedElement: key
        }
    } else {
        select.value = null
    }
}

function onStart(e) {
    select.value = null
    setTimeout(() => {
        e.clone.style.backgroundColor = 'green'
    }, 0)
}

const sortableOptions = {
    animation: 150,
    delay: 50,
    forceFallback: true,
    dragClass: "sortable-drag",
    ghostClass: "ghost-item"
    // Add options to prevent ghosting here
};

const onEnd = () => {
    select.value = null
    // console.log('Drag ended:', event.oldIndex, event.newIndex);
    // Optional: logic to update your store/backend
};
</script>

<style scoped lang="scss">
.items {
    transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.items.slide {
    transform: translateX(-220px);
}

.white-bg {
    background-color: white;
}

.q-item {
    border-bottom: solid lightgray 1px;
}

.ghost-item {
    opacity: 0 !important;
}

/* Target the nested div with the 'bg-white' class inside the dragged clone */
.sortable-drag .white-bg {
    background-color: $primary !important;
    opacity: 0.5 !important;
}

/* If the q-item or q-item-section also have backgrounds, make them transparent as well */
.sortable-drag .q-item,
.sortable-drag .q-item-section {
    background-color: transparent !important;
}
</style>