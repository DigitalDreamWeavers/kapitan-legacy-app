export default [
    {
        path: '/barangay/case-templates',
        name: 'Case Templates',
        component: () => import('@/views/my-barangay/case-templates'),
        meta:
        {
            name: 'Barangay Case Templates',
            page: 'list',
        },
        children:
        [
            {
                path: 'create',
                name: 'Create Case Template',
                component: () => import('@/views/my-barangay/case-templates'),
                meta:
                {
                    page: 'create',
                    subPage: 'main',
                },
            },
            {
                path: ':code',
                name: 'View Case Template',
                component: () => import('@/views/my-barangay/case-templates'),
                meta:
                {
                    page: 'view',
                },
                children:
                [
                    {
                        path: 'edit',
                        name: 'Edit Case Template',
                        component: () => import('@/views/my-barangay/case-templates'),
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