export default [
    {
        path: '/cases',
        name: 'Lupon Cases',
        component: () => import('@/views/app/cases'),
        meta:
        {
            name: 'Lupon Case',
            page: 'list',
        },
        children:
        [
            {
                path: 'create',
                name: 'Create Lupon Case',
                component: () => import('@/views/app/cases'),
                meta:
                {
                    page: 'create',
                    subPage: 'main',
                },
            },
            {
                path: ':code',
                name: 'View Lupon Case',
                component: () => import('@/views/app/cases'),
                meta:
                {
                    page: 'view',
                },
                children:
                [
                    {
                        path: 'create/documents',
                        name: 'Create Lupon Case Document',
                        component: () => import('@/views/app/cases'),
                        meta:
                        {
                            page: 'create',
                            subPage: 'documents',
                        },
                    },
                    {
                        path: 'create/proceedings',
                        name: 'Create Lupon Case Proceedings',
                        component: () => import('@/views/app/cases'),
                        meta:
                        {
                            page: 'create',
                            subPage: 'proceedings',
                        },
                    },
                    {
                        path: 'create/settlements',
                        name: 'Create Lupon Case Settlements',
                        component: () => import('@/views/app/cases'),
                        meta:
                        {
                            page: 'create',
                            subPage: 'settlements',
                        },
                    },
                    {
                        path: 'edit',
                        name: 'Edit Lupon Case',
                        component: () => import('@/views/app/cases'),
                        meta:
                        {
                            page: 'edit',
                            subPage: 'main',
                        },
                    },
                    {
                        path: 'edit/documents/:id',
                        name: 'Edit Lupon Case Document',
                        component: () => import('@/views/app/cases'),
                        meta:
                        {
                            page: 'edit',
                            subPage: 'documents',
                        },
                    },
                    {
                        path: 'edit/proceedings/:id',
                        name: 'Edit Lupon Case Proceeding',
                        component: () => import('@/views/app/cases'),
                        meta:
                        {
                            page: 'edit',
                            subPage: 'proceedings',
                        },
                    },
                    {
                        path: 'edit/settlements/:id',
                        name: 'Edit Lupon Case Settlement',
                        component: () => import('@/views/app/cases'),
                        meta:
                        {
                            page: 'edit',
                            subPage: 'settlements',
                        },
                    },
                ],
            },
        ],
    },
];