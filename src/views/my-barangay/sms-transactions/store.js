import { baseStates, baseMutations, baseActions, baseGetters } from '@/stores/base';

export const myBarangaySmsTransaction = {

    namespaced: true,

    state:
    {
        ...baseStates,

        url: '/barangay/sms-transactions',

        smsTransaction: {},
    },

    mutations:
    {
        ...baseMutations,
    },

    actions:
    {
        ...baseActions,
    },

    getters:
    {
        ...baseGetters,
    },
};
