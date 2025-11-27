<template>
    <q-page :class="{ 'q-pa-md': q.screen.gt.xs }" style="box-sizing: border-box;">
        <q-layout view="hHh lpR fFf" container class="layouts shadow-4">

            <q-header class="bg-primary text-white">
                <q-toolbar>
                    <q-toolbar-title class="text-center">
                        Starred
                    </q-toolbar-title>

                    <q-btn dense flat round icon="menu" @click="rightDrawerOpen = !rightDrawerOpen" />
                </q-toolbar>
            </q-header>

            <q-drawer show-if-above v-model="rightDrawerOpen" side="right" bordered>
                <!-- drawer content -->
            </q-drawer>
            <q-page-container class="bg-grey-4">
                <q-list :class="{ 'no-v-scroll': itemID }" bordered dense separator
                    v-touch-pan.mouse.vertical.prevent="handlePan">
                    <q-item draggable="false" :data-id="item.id" @mouseenter="onMouseEnter"
                        :class="{ 'dragged': item.id == itemID }" dense v-for="item in list" :key="item.id"
                        class="item">
                        {{ item.name }}
                    </q-item>
                </q-list>
            </q-page-container>
        </q-layout>
    </q-page>
</template>


<script setup>
import { useQuasar } from 'quasar';
import { ref, computed } from 'vue';

const q = useQuasar()

const rightDrawerOpen = ref(false)

const itemID = ref()
const distance = ref(0)
const hoverItem = ref()
const offset = computed(() => `${distance.value}px`)

const list = ref([
    {
        name: 'Joao',
        id: 1
    },
    {
        name: 'Jean',
        id: 2
    },
    {
        name: 'Johanna',
        id: 3
    },
    {
        name: 'Juan',
        id: 4
    }
])


function onMouseEnter(e) {
    hoverItem.value = e.target
}

function handlePan({ ...newInfo }) {
    if (newInfo.isFirst)
        itemID.value = hoverItem.value.getAttribute('data-id')

    if (!newInfo.isFinal) {
        distance.value = newInfo.offset.y
    } else {
        itemID.value = null
    }
}
</script>

<style scoped lang="scss">
.layouts {
    box-sizing: border-box;
    min-height: 94vh;
    border-radius: 10px;
    max-width: 800px;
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

.item {
    position: relative;
}

.item:nth-child(even) {
    background-color: rgb(203, 199, 199);
}

.item.dragged {
    background-color: rgb(248, 248, 139);
    transform: translateY(v-bind(offset));
    opacity: 0.7;
    z-index: 5;
}

.add-z-index {
    z-index: 5;
}

.no-v-scroll {
    overflow-y: hidden;
}
</style>