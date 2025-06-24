export default [
    {
        path: '/administration/document-types',
        name: 'Administration / Document Types',
        component: () => import('@/views/administration/document-types'),
        meta:
        {
            name: 'Document Templates',
            page: 'list',
        },
        children:
        [
            {
                path: 'create',
                name: 'Create Document Template',
                component: () => import('@/views/administration/document-types'),
                meta:
                {
                    page: 'create',
                    subPage: 'main',
                },
            },
            {
                path: ':code',
                name: 'View Document Template',
                component: () => import('@/views/administration/document-types'),
                meta:
                {
                    page: 'view',
                },
                children:
                [
                    {
                        path: 'edit',
                        name: 'Edit Document Template',
                        component: () => import('@/views/administration/document-types'),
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