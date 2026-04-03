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

            <q-drawer :breakpoint="500" class="bg-grey-4" :width="200" persistent show-if-above side="left" bordered>
                <!-- drawer content -->
                <q-list bordered>
                    <q-item clickable :active="$route.name == link" @click="navigate(link)" v-ripple
                        v-for="{ name, icon, link } in actions" :key="name">
                        <q-item-section avatar>
                            <q-icon color="primary" :name="icon" />
                        </q-item-section>

                        <q-item-section>{{ name }}</q-item-section>
                    </q-item>
                </q-list>
            </q-drawer>

            <q-page-container>
                <router-view />
            </q-page-container>

        </q-layout>
    </q-page>
</template>

<script setup>
import { useQuasar } from 'quasar';
import { useRouter } from 'vue-router';
import { useRouterStore } from 'src/stores/router-store';
import { storeToRefs } from 'pinia';

const routerStore = useRouterStore()
const { nestedSettingsRoute } = storeToRefs(routerStore)
const router = useRouter()
const q = useQuasar()

const actions = [
    {
        name: 'Account',
        icon: 'account_circle',
        link: 'account-settings'
    },
    {
        name: 'Appearance',
        icon: 'far fa-image',
        link: 'appearance-settings'
    },
    {
        name: 'Dates',
        icon: 'date_range',
        link: 'options-settings'
    },
    {
        name: 'Budget Options',
        icon: 'fa fa-tasks',
        link: 'dates-settings'
    },
    {
        name: 'Security',
        icon: 'security',
        link: 'security-settings'
    },
    {
        name: 'Social',
        icon: 'fas fa-user-friends',
        link: 'social-settings'
    }
]

function navigate(link) {
    nestedSettingsRoute.value = link
    router.push({ name: link })
}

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