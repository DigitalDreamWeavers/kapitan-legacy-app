export default [
    {
        path: '/administration/templates',
        name: 'Administration / Barangay Templates',
        component: () => import('@/views/administration/templates'),
        meta:
        {
            name: 'Barangay Templates',
            page: 'list',
        },
        children:
        [
            {
                path: 'create',
                name: 'Create Barangay Template',
                component: () => import('@/views/administration/templates'),
                meta:
                {
                    page: 'create',
                    subPage: 'main',
                },
            },
            {
                path: ':code',
                name: 'View Barangay Template',
                component: () => import('@/views/administration/templates'),
                meta:
                {
                    page: 'view',
                },
                children:
                [
                    {
                        path: 'edit',
                        name: 'Edit Barangay Template',
                        component: () => import('@/views/administration/templates'),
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