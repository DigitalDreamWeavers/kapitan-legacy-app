export default [
    {
        path: '/residents',
        name: 'Residents',
        component: () => import('@/views/app/residents'),
        meta:
        {
            page: 'list',
        },
        children:
        [
            {
                path: 'create',
                name: 'Create Resident',
                component: () => import('@/views/app/residents'),
                meta:
                {
                    page: 'create',
                    subPage: 'main',
                },
            },
            {
                path: ':code',
                name: 'View Resident',
                component: () => import('@/views/app/residents'),
                meta:
                {
                    page: 'view',
                },
                children:
                [
                    {
                        path: 'edit',
                        name: 'Edit Resident',
                        component: () => import('@/views/app/residents'),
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