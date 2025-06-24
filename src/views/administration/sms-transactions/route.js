export default [
    {
        path: '/administration/sms-transactions',
        name: 'Administration / SMS Transactions',
        component: () => import('@/views/administration/sms-transactions'),
        meta:
        {
            page: 'list',
        },
        children:
        [
            {
                path: 'create',
                name: 'Administration / Create SMS Transaction',
                component: () => import('@/views/administration/sms-transactions'),
                meta:
                {
                    page: 'create',
                    subPage: 'main',
                },
            },
            {
                path: ':code',
                name: 'Administration /View SMS Transaction',
                component: () => import('@/views/administration/sms-transactions'),
                meta:
                {
                    page: 'view',
                },
                children:
                [
                    {
                        path: 'edit',
                        name: 'Administration / Edit SMS Transaction',
                        component: () => import('@/views/administration/sms-transactions'),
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