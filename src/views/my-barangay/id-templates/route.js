export default [
    {
        path: '/barangay/id-templates',
        name: 'Barangay ID Templates',
        component: () => import('@/views/my-barangay/id-templates'),
        meta:
        {
            name: 'Barangay ID Templates',
            page: 'list',
        },
        children:
            [
                {
                    path: 'create',
                    name: 'Create ID Template',
                    component: () => import('@/views/my-barangay/id-templates'),
                    meta:
                    {
                        page: 'create',
                        subPage: 'main',
                    },
                },
                {
                    path: ':code',
                    name: 'View ID Template',
                    component: () => import('@/views/my-barangay/id-templates'),
                    meta:
                    {
                        page: 'view',
                    },
                    children:
                        [
                            {
                                path: 'edit',
                                name: 'Edit ID Template',
                                component: () => import('@/views/my-barangay/id-templates'),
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