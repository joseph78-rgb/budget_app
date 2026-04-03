<template>
    <q-page class="bg-white">
        <q-list bordered separator>
            <q-item>
                <q-item-section avatar>
                    <q-icon size="xl" name="far fa-image" />
                </q-item-section>

                <q-item-section>
                    <q-item-label header class="text-h6">Appearance</q-item-label>
                </q-item-section>
            </q-item>
            <q-item>
                <q-item-section>
                    <div class="text-weight-bold">
                        Theme
                    </div>
                    <q-select dense outlined v-model="theme"
                        :options="['green', 'orange', 'blue', 'purple', 'pink', 'teal', 'yellow']" rounded
                        :color="theme">
                        <template v-slot:prepend>
                            <q-badge :color="theme" />
                        </template>
                        <template v-slot:option="scope">
                            <q-item v-bind="scope.itemProps">
                                <q-item-section avatar>
                                    <q-badge :color="scope.opt" />
                                </q-item-section>
                                <q-item-section>
                                    <q-item-label class="text-capitalize">{{ scope.opt }}</q-item-label>
                                </q-item-section>
                            </q-item>
                        </template>
                    </q-select>
                </q-item-section>
            </q-item>
            <q-item>
                <q-item-section>
                    <div class="text-weight-bold">
                        Dark Mode:
                    </div>
                    <q-option-group :options="options" color="primary" type="radio" v-model="darkMode" />
                </q-item-section>
            </q-item>
        </q-list>
    </q-page>
</template>

<script setup>
import { ref } from 'vue';
const darkMode = ref('dark')
const theme = ref('blue')

const options = [
    { label: 'Dark', value: 'dark' },
    { label: 'Light', value: 'light' },
    { label: 'Auto', value: 'auto' }
]
</script>