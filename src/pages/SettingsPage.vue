<template>
    <q-page :class="{ 'q-pa-md': q.screen.gt.xs }" style="box-sizing: border-box;">
        <q-layout view="hHh lpR fFf" container class="layouts shadow-4">

            <q-header class="bg-primary text-white">
                <q-toolbar>
                    <q-toolbar-title class="text-center">
                        Settings
                    </q-toolbar-title>

                    <q-btn dense flat round icon="menu" @click="rightDrawerOpen = !rightDrawerOpen" />
                </q-toolbar>
            </q-header>

            <q-drawer show-if-above v-model="rightDrawerOpen" side="right" bordered>
                <!-- drawer content -->
            </q-drawer>

            <q-page-container class="bg-grey-4">
                <q-page>
                    <p>Starred page</p>
                </q-page>
            </q-page-container>

        </q-layout>
    </q-page>
</template>

<script setup>
import { useQuasar } from 'quasar';
import { ref } from 'vue';

const q = useQuasar()

const rightDrawerOpen = ref(false)
</script>

<style scoped lang="scss">
.layouts {
    box-sizing: border-box;
    min-height: calc(100vh - 40px);
    border-radius: 10px;
}
</style>