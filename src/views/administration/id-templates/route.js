export default [
    {
        path: '/administration/id-templates',
        name: 'Administration / Barangay ID Templates',
        component: () => import('@/views/administration/id-templates'),
        meta:
        {
            name: 'Barangay ID Templates',
            page: 'list',
        },
        children:
        [
            {
                path: 'create',
                name: 'Create Barangay ID Template',
                component: () => import('@/views/administration/id-templates'),
                meta:
                {
                    page: 'create',
                    subPage: 'main',
                },
            },
            {
                path: ':code',
                name: 'View Barangay ID Template',
                component: () => import('@/views/administration/id-templates'),
                meta:
                {
                    page: 'view',
                },
                children:
                [
                    {
                        path: 'edit',
                        name: 'Edit Barangay ID Template',
                        component: () => import('@/views/administration/id-templates'),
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