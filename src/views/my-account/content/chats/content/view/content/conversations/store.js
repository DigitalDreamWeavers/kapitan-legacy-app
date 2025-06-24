import { baseStates, baseMutations, baseActions, baseGetters } from '@/stores/base';

export const myAccountChatMessage = {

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

        prepend: ({ commit }, item) =>
        {
            commit('prepend', item);
        },
    },

    getters:
    {
        ...baseGetters,
    },
};
