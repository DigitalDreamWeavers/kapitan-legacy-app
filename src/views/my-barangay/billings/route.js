export default [
    {
        path: '/barangay/billings',
        name: 'Barangay Billings',
        component: () => import('@/views/my-barangay/billings'),
        meta:
        {
            page: 'list',
        },
        children:
        [
            {
                path: ':code',
                name: 'View Barangay Billing',
                component: () => import('@/views/my-barangay/billings'),
                meta:
                {
                    page: 'view',
                },
            },
        ],
    },
];