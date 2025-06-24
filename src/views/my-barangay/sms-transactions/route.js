export default [
    {
        path: '/barangay/sms-transactions',
        name: 'Barangay SMS Transactions',
        component: () => import('@/views/my-barangay/sms-transactions'),
        meta:
        {
            page: 'list',
        },
        children:
        [
            {
                path: 'create',
                name: 'Create SMS Transaction',
                component: () => import('@/views/my-barangay/sms-transactions'),
                meta:
                {
                    page: 'create',
                    subPage: 'main',
                },
            },
            {
                path: ':code',
                name: 'View SMS Transaction',
                component: () => import('@/views/my-barangay/sms-transactions'),
                meta:
                {
                    page: 'view',
                },
                children:
                [
                    {
                        path: 'edit',
                        name: 'Edit SMS Transaction',
                        component: () => import('@/views/my-barangay/sms-transactions'),
                        meta:
                        {
                            page: 'edit',
                            subPage: 'main',
                        },
                    },
                ],
            },
        ],
    },
];