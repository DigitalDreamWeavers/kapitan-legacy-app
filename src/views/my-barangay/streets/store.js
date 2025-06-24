import { baseStates, baseMutations, baseActions, baseGetters } from '@/stores/base';

export const myBarangayStreet = {

    namespaced: true,

    state:
    {
        ...baseStates,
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
