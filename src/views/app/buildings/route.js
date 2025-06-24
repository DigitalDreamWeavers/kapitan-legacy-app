export default [
    {
        path: '/buildings',
        name: 'Lot/Buildings',
        component: () => import('@/views/app/buildings'),
        meta:
        {
            page: 'list',
        },
        children:
        [
            {
                path: 'create',
                name: 'Create Lot/Building',
                component: () => import('@/views/app/buildings'),
                meta:
                {
                    page: 'create',
                    subPage: 'main',
                },
            },
            {
                path: ':code',
                name: 'View Lot/Building',
                component: () => import('@/views/app/buildings'),
                meta:
                {
                    page: 'view',
                },
                children:
                [
                    {
                        path: 'edit',
                        name: 'Edit Lot/Building',
                        component: () => import('@/views/app/buildings'),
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