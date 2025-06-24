export default [
    {
        path: '/blotters',
        name: 'Blotter Records',
        component: () => import('@/views/app/blotters'),
        meta:
        {
            name: 'Blotter Record',
            page: 'list',
        },
        children:
        [
            {
                path: 'create',
                name: 'Create Blotter Record',
                component: () => import('@/views/app/blotters'),
                meta:
                {
                    page: 'create',
                    subPage: 'main',
                },
            },
            {
                path: ':code',
                name: 'View Blotter Record',
                component: () => import('@/views/app/blotters'),
                meta:
                {
                    page: 'view',
                },
                children:
                [
                    {
                        path: 'edit',
                        name: 'Edit Blotter Record',
                        component: () => import('@/views/app/blotters'),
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