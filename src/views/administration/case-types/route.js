export default [
    {
        path: '/administration/case-types',
        name: 'Administration / Barnagay Case Templates',
        component: () => import('@/views/administration/case-types'),
        meta:
        {
            name: 'Barangay Case Templates',
            page: 'list',
        },
        children:
        [
            {
                path: 'create',
                name: 'Create Barangay / Case Template',
                component: () => import('@/views/administration/case-types'),
                meta:
                {
                    page: 'create',
                    subPage: 'main',
                },
            },
            {
                path: ':code',
                name: 'View Barangay / Case Template',
                component: () => import('@/views/administration/case-types'),
                meta:
                {
                    page: 'view',
                },
                children:
                [
                    {
                        path: 'edit',
                        name: 'Edit Barangay / Case Template',
                        component: () => import('@/views/administration/case-types'),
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