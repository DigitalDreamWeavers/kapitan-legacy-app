import {
    baseStates,
    baseMutations,
    baseActions,
    baseGetters,
} from '@/stores/base';

import Http from '@/services';

export const adminInvoice = {

    namespaced: true,

    state:
    {
        ...baseStates,

        url: '/administration/invoices',

        accounts: [],
        accountsLoading: false,

        officials: [],
        officialsLoading: false,
    },

    mutations:
    {
        ...baseMutations,

        setPrerequisite: (state, module) =>
        {
            state[module.state] = module.items;
        },
    },

    actions:
    {
        ...baseActions,

        loadPrerequisite: async ({ commit }, module) =>
        {
            commit('setLoading', { action: module.action, boolean: true });
    
            const response = await Http.get(module.url);
    
            commit('setLoading', { action: module.action, boolean: false });

            if (response.status === 200) commit('setPrerequisite', { state: module.action, items: response.data.data });
    
            return response;
        },
    },

    getters:
    {
        ...baseGetters,

        barangays: state => state.barangays,

        accounts: state => state.accounts,

        officials: state => state.officials,
    },
};
