import { baseStates, baseMutations, baseActions, baseGetters } from '@/stores/base';

export const myBarangayTemplateActivity = {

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
