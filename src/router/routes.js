
const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      {
        path: '',
        name: 'budgets',
        children: [
          { path: '', name: 'budgets-list', component: () => import('src/pages/budget/BudgetsListPage.vue') },
          { path: '/budget', name: 'budget', component: () => import('src/pages/budget/CurrentBudgetPage.vue') }
        ],
        component: () => import('src/pages/BudgetsPage.vue')
      },
      { path: '/starred', name: 'starred', component: () => import('src/pages/StarredPage.vue') },
      { path: '/settings', name: 'settings', component: () => import('src/pages/SettingsPage.vue') }
    ],
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
]

export default routes
