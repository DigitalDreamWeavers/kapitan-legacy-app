export default [
    {
        path: '/vawcs',
        name: 'VAWC Records',
        component: () => import('@/views/app/vawcs'),
        meta:
        {
            name: 'VAWC Records',
            page: 'list',
        },
        children:
        [
            {
                path: 'create',
                name: 'Create VAWC Record',
                component: () => import('@/views/app/vawcs'),
                meta:
                {
                    page: 'create',
                    subPage: 'main',
                },
            },
            {
                path: ':code',
                name: 'View VAWC Record',
                component: () => import('@/views/app/vawcs'),
                meta:
                {
                    page: 'view',
                },
                children:
                [
                    {
                        path: 'edit',
                        name: 'Edit VAWC Record',
                        component: () => import('@/views/app/vawcs'),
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