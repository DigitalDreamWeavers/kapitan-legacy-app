export default [
    {
        path: '/documents',
        name: 'Documents',
        component: () => import('@/views/app/documents'),
        meta:
        {
            name: 'Documents',
            page: 'list',
        },
        children:
        [
            {
                path: 'create',
                name: 'Create Document',
                component: () => import('@/views/app/documents'),
                meta:
                {
                    page: 'create',
                    subPage: 'main',
                },
            },
            {
                path: ':code',
                name: 'View Document',
                component: () => import('@/views/app/documents'),
                meta:
                {
                    page: 'view',
                },
                children:
                [
                    {
                        path: 'edit',
                        name: 'Edit Document',
                        component: () => import('@/views/app/documents'),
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