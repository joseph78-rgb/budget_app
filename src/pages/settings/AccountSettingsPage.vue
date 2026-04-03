<template>
    <q-page class="bg-white">
        <q-card class="my-card" flat bordered>
            <q-item>
                <q-item-section avatar>
                    <q-icon size="xl" name="account_circle" />
                </q-item-section>

                <q-item-section>
                    <q-item-label class="text-h6">Account</q-item-label>
                </q-item-section>
            </q-item>

            <q-separator />

            <q-item dense>
                <q-list bordered separator>
                    <q-item clickable v-ripple>
                        <q-item-section avatar>
                            <q-icon size="md" name="file_download" />
                        </q-item-section>

                        <q-item-section>
                            <q-item-label>Import Data</q-item-label>
                            <q-item-label caption>Import data from your json file and replace your current
                                data.
                                NOTE This is not reversible.</q-item-label>
                        </q-item-section>
                    </q-item>
                    <q-item clickable v-ripple>
                        <q-item-section avatar>
                            <q-icon size="md" name="file_upload" />
                        </q-item-section>

                        <q-item-section>
                            <q-item-label>Export All Data</q-item-label>
                            <q-item-label caption>Export all your data into a json file</q-item-label>
                        </q-item-section>
                    </q-item>
                </q-list>
            </q-item>
        </q-card>
    </q-page>
</template>