export default [
    {
        path: '/administration/case-templates',
        name: 'Administration / Barangay Case Templates',
        component: () => import('@/views/administration/case-templates'),
        meta:
        {
            name: 'Barangay Case Templates',
            page: 'list',
        },
        children:
        [
            {
                path: 'create',
                name: 'Create Barangay Case Template',
                component: () => import('@/views/administration/case-templates'),
                meta:
                {
                    page: 'create',
                    subPage: 'main',
                },
            },
            {
                path: ':code',
                name: 'View Barangay Case Template',
                component: () => import('@/views/administration/case-templates'),
                meta:
                {
                    page: 'view',
                },
                children:
                [
                    {
                        path: 'edit',
                        name: 'Edit Barangay Case Template',
                        component: () => import('@/views/administration/case-templates'),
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