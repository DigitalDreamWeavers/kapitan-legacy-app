import { baseStates, baseMutations, baseActions, baseGetters } from '@/stores/base';

export const myBarangaySms = {

    namespaced: true,

    state:
    {
        ...baseStates,

        url: '/barangay/sms-credits',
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
        ...baseGetters
    },
};
