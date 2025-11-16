import { defineStore, acceptHMRUpdate } from 'pinia'
import { reactive, ref } from 'vue'

export const useBudgetStore = defineStore('budget-store', () => {

    const selectedBudget = ref([])
    const selectedBudgetName = ref()

    const budgets = reactive([{
        key: 1,
        name: 'January',
        amount: 65000,
        budget: [
            {
                id: 1,
                name: 'Salary',
                amout: 50000,
                type: 'income',
                date: '2015-03-25'
            },
            {
                id: 2,
                name: 'Rent',
                amout: 5000,
                type: 'expense',
                date: '2015-03-25'
            },
            {
                id: 3,
                name: 'Groceries',
                amout: 3500,
                type: 'expense',
                date: '2015-03-25'
            },
            {
                id: 4,
                name: 'Bonus',
                amout: 250,
                type: 'income',
                date: '2015-03-25'
            },
            {
                id: 5,
                name: 'Transport',
                amout: 2500,
                type: 'expense',
                date: '2015-03-25'
            }
        ]
    },
    {
        key: 2,
        name: 'School Pocket Money',
        amount: 8000,
        budget: [
            {
                id: 1,
                name: 'Pocket Money',
                amout: 500,
                type: 'income',
                date: '2015-03-25'
            },
            {
                id: 2,
                name: 'Shopping',
                amout: 200,
                type: 'expense',
                date: '2015-03-25'
            },
            {
                id: 3,
                name: 'Snacks',
                amout: 400,
                type: 'expense',
                date: '2015-03-25'
            },
            {
                id: 4,
                name: 'Credit',
                amout: 250,
                type: 'income',
                date: '2015-03-25'
            }
        ]
    },
    {
        key: 3,
        name: 'March',
        amount: 2264340,
        budget: []
    }])

    function selectBudget({ name, budget }) {
        selectedBudget.value = budget
        selectedBudgetName.value = name
    }

    return {
        selectBudget,
        selectedBudgetName,
        budgets,
        selectedBudget
    }
})

if (import.meta.hot) {
    import.meta.hot.accept(acceptHMRUpdate(useBudgetStore, import.meta.hot))
}
