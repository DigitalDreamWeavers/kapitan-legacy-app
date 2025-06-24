export default [
    {
        path: '/barangay/templates',
        name: 'Barangay Templates',
        component: () => import('@/views/my-barangay/templates'),
        meta:
        {
            name: 'Barangay Templates',
            page: 'list',
        },
        children:
        [
            {
                path: 'create',
                name: 'Create Template',
                component: () => import('@/views/my-barangay/templates'),
                meta:
                {
                    page: 'create',
                    subPage: 'main',
                },
            },
            {
                path: ':code',
                name: 'View Template',
                component: () => import('@/views/my-barangay/templates'),
                meta:
                {
                    page: 'view',
                },
                children:
                [
                    {
                        path: 'edit',
                        name: 'Edit Template',
                        component: () => import('@/views/my-barangay/templates'),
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