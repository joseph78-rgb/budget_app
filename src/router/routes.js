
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
      {
        path: '/settings',
        name: 'settings',
        children: [
          { path: '', name: 'account-settings', component: () => import('src/pages/settings/AccountSettingsPage.vue') },
          { path: '/appearance', name: 'appearance-settings', component: () => import('src/pages/settings/AppearanceSettingsPage.vue') },
          { path: '/options', name: 'options-settings', component: () => import('src/pages/settings/BudgetOptionsSettingsPage.vue') },
          { path: '/dates', name: 'dates-settings', component: () => import('src/pages/settings/DatesSettingsPage.vue') },
          { path: '/security', name: 'security-settings', component: () => import('src/pages/settings/SecuritySettingsPage.vue') },
          { path: '/social', name: 'social-settings', component: () => import('src/pages/settings/SocialSettingsPage.vue') },
        ],
        component: () => import('src/pages/SettingsPage.vue')
      }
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
