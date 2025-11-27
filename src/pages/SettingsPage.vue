<template>
    <q-page :class="{ 'q-pa-md': q.screen.gt.xs }" style="box-sizing: border-box;">
        <q-layout view="hHh lpR fFf" container class="layouts shadow-4">

            <q-header class="bg-primary text-white">
                <q-toolbar>
                    <q-toolbar-title class="text-center">
                        Settings
                    </q-toolbar-title>

                </q-toolbar>
            </q-header>

            <q-drawer :breakpoint="500" :width="200" persistent show-if-above side="left" bordered>
                <!-- drawer content -->
                <q-list bordered>
                    <q-item clickable v-ripple v-for="{ name, icon } in actions" :key="name">
                        <q-item-section avatar>
                            <q-icon color="primary" :name="icon" />
                        </q-item-section>

                        <q-item-section>{{ name }}</q-item-section>
                    </q-item>
                </q-list>
            </q-drawer>

            <q-page-container class="bg-grey-4">
                <q-page>

                </q-page>
            </q-page-container>

        </q-layout>
    </q-page>
</template>

<script setup>
import { useQuasar } from 'quasar';


const q = useQuasar()

const actions = [
    {
        name: 'Account',
        icon: 'account_circle'
    },
    {
        name: 'Appearance',
        icon: 'far fa-image'
    },
    {
        name: 'Dates',
        icon: 'date_range'
    },
    {
        name: 'Budget Options',
        icon: 'fa fa-tasks'
    },
    {
        name: 'Security',
        icon: 'security'
    },
    {
        name: 'Help',
        icon: 'fa fa-question'
    },
    {
        name: 'Social',
        icon: 'fas fa-user-friends'
    }
]

</script>

<style scoped lang="css">
p {
    line-height: 0;
}

.inp:hover {
    cursor: pointer;
}

.inp {
    user-select: none;
    -webkit-user-select: none;
    -ms-user-select: none;
}

.elem {
    transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

div.swipe {
    transform: translateX(200px);
}

input:hover {
    cursor: pointer;
}

.layouts {
    max-width: 800px;
    box-sizing: border-box;
    min-height: 94vh;
    border-radius: 10px;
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
</style>