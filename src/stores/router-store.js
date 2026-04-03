import { defineStore, acceptHMRUpdate } from 'pinia'

export const useRouterStore = defineStore('router', {
    state: () => ({
        nestedBudgetRoute: 'budgets-list',
        nestedSettingsRoute: 'account-settings'
    })
})

if (import.meta.hot) {
    import.meta.hot.accept(acceptHMRUpdate(useRouterStore, import.meta.hot))
}
