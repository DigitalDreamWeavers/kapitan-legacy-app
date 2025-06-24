export default [
    {
        path: '/administration/barangays',
        name: 'Administration / Barangays',
        component: () => import('@/views/administration/barangays'),
        meta:
        {
            page: 'list',
        },
        children:
        [
            {
                path: 'create',
                name: 'Create Barangay',
                component: () => import('@/views/administration/barangays'),
                meta:
                {
                    page: 'create',
                    subPage: 'main',
                },
            },
            {
                path: ':code',
                name: 'View Barangay',
                component: () => import('@/views/administration/barangays'),
                meta:
                {
                    page: 'view',
                },
                children:
                [
                    {
                        path: 'edit',
                        name: 'Edit Barangay',
                        component: () => import('@/views/administration/barangays'),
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