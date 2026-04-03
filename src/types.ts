export interface Budget {
    id: number,
    name: string,
    amount: number,
    date: string
}

export interface Budgets {
    key: number,
    name: string,
    amount: number,
    budget: Budget[]
}

export type SelectBudget = (budget: { name: string, budget: Budget[] }) => void

export type GetBudgetsTotals = (budget: Budget[], type?: String) => number