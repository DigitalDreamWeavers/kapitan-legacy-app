import { baseStates, baseMutations, baseActions, baseGetters } from '@/stores/base';

export const myBarangayBusinessType = {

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
