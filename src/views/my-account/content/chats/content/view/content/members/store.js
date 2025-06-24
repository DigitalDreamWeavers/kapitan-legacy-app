import { baseStates, baseMutations, baseActions, baseGetters } from '@/stores/base';

import Http from '@/services';

export const myAccountChatMember = {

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

        customStore: async ({ commit }, { url, form }) =>
        {
            commit('setLoading', { action: 'store', boolean: true });

            const response = await Http.post(url, form);

            commit('setLoading', { action: 'store', boolean: false });

            if (response.status === 200 || response.status === 201) commit('append', response.data);

            return response;
        },
    },

    getters:
    {
        ...baseGetters,
    },
};
