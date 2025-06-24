import { baseStates, baseMutations, baseActions, baseGetters } from '@/stores/base';

export const myBarangayOfficial = {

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
