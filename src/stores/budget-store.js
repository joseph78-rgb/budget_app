import { defineStore, acceptHMRUpdate } from 'pinia'
import { computed, reactive, ref } from 'vue'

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
                amount: 50000,
                date: '2015-03-25'
            },
            {
                id: 2,
                name: 'Rent',
                amount: -5000,
                date: '2015-03-25'
            },
            {
                id: 3,
                name: 'Groceries',
                amount: -3500,
                date: '2015-03-25'
            },
            {
                id: 4,
                name: 'Bonus',
                amount: 250,
                date: '2015-03-25'
            },
            {
                id: 5,
                name: 'Transport',
                amount: -2500,
                date: '2015-03-25'
            }
        ]
    },
    {
        key: 2,
        name: 'School Pocket Money Up To 30th Dec',
        amount: 8000,
        budget: [
            {
                id: 1,
                name: 'Pocket Money',
                amount: 500,
                date: '2015-03-25'
            },
            {
                id: 2,
                name: 'Shopping',
                amount: -200,
                date: '2015-03-25'
            },
            {
                id: 3,
                name: 'Snacks',
                amount: -400,
                date: '2015-03-25'
            },
            {
                id: 4,
                name: 'Credit',
                amount: 250,
                date: '2015-03-25'
            },

        ]
    },
    {
        key: 3,
        name: 'March',
        amount: 2264340,
        budget: [
            {
                id: 1,
                name: 'Party',
                amount: -2250,
                date: '2015-03-25'
            }
        ]
    }])

    function selectBudget({ name, budget }) {
        selectedBudget.value = budget
        selectedBudgetName.value = name
    }

    const getABudgetTotals = (budget, type) => {
        if (!budget) return
        if (type)
            budget = type == 'expense' ?
                budget?.filter(item => item?.amount < 0) :
                budget?.filter(item => item?.amount > -1)

        return budget.reduce((total, item) => total + Number(item.amount), 0)
    }

    const getTotalIncome = computed(() => getABudgetTotals(selectedBudget.value, 'income') ?? 0)

    const getTotalExpense = computed(() => getABudgetTotals(selectedBudget.value, 'expense') ?? 0)

    const getBudgetTotals = computed(() => getTotalIncome.value + getTotalExpense.value)

    const getBudgetsTotals = computed(
        () => budgets.reduce((summation, item) => summation + item.budget
            .reduce((sum, budget) => sum + Number(budget.amount),
                0),
            0))
    return {
        getBudgetTotals,
        getBudgetsTotals,
        getTotalIncome,
        getTotalExpense,
        getABudgetTotals,
        selectBudget,
        selectedBudgetName,
        budgets,
        selectedBudget
    }
})

if (import.meta.hot) {
    import.meta.hot.accept(acceptHMRUpdate(useBudgetStore, import.meta.hot))
}
