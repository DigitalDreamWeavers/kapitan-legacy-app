export default [
    {
        path: '/establishments',
        name: 'Establishments',
        component: () => import('@/views/app/establishments'),
        meta:
        {
            page: 'list',
        },
        children:
        [
            {
                path: 'create',
                name: 'Create Establishment',
                component: () => import('@/views/app/establishments'),
                meta:
                {
                    page: 'create',
                    subPage: 'main',
                },
            },
            {
                path: ':code',
                name: 'View Establishment',
                component: () => import('@/views/app/establishments'),
                meta:
                {
                    page: 'view',
                },
                children:
                [
                    {
                        path: 'edit',
                        name: 'Edit Establishment',
                        component: () => import('@/views/app/establishments'),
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