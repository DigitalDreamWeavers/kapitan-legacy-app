export default [
    {
        path: '/administration/invoices',
        name: 'Administration / Billing',
        component: () => import('@/views/administration/invoices'),
        meta:
        {
            page: 'list',
        },
        children:
        [
            {
                path: 'create',
                name: 'Create Billing',
                component: () => import('@/views/administration/invoices'),
                meta:
                {
                    page: 'create',
                    subPage: 'main',
                },
            },
            {
                path: ':code',
                name: 'View Billing',
                component: () => import('@/views/administration/invoices'),
                meta:
                {
                    page: 'view',
                },
                children:
                [
                    {
                        path: 'edit',
                        name: 'Edit Billing',
                        component: () => import('@/views/administration/invoices'),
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