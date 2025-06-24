import {
    baseStates,
    baseMutations,
    baseActions,
    baseGetters,
} from '@/stores/base';

import Http from '@/services';

export const myBarangay = {

    namespaced: true,

    state:
    {
        ...baseStates,

        url: '/barangay',

        profile: {},
        profileLoading: false,

        positions: [],
        positionsLoading: false,

        accounts: [],
        accountsLoading: false,

        officials: [],
        officialsLoading: false,

        members: [],
        membersLoading: false,

        officers: [],
        officersLoading: false,

        caseSetting: {},
        caseSettingLoading: false,
    },

    mutations:
    {
        ...baseMutations,

        setProfile: (state, item) =>
        {
            state.profile = item;
        },

        setPrerequisite: (state, module) =>
        {
            state[module.state] = module.items;
        },

        setCaseSetting: (state, data) =>
        {
            state.caseSetting = data;
        },
    },

    actions:
    {
        ...baseActions,

        loadProfile: async ({ commit }, url) =>
        {
            commit('setLoading', { action: 'profile', boolean: true });
    
            const response = await Http.get(url);
    
            commit('setLoading', { action: 'profile', boolean: false });

            if (response.status === 200) commit('setProfile', response.data);
    
            return response;
        },

        loadPrerequisite: async ({ commit }, module) =>
        {
            commit('setLoading', { action: module.action, boolean: true });
    
            const response = await Http.get(module.url);
    
            commit('setLoading', { action: module.action, boolean: false });

            if (response.status === 200) commit('setPrerequisite', { state: module.action, items: response.data.data });
    
            return response;
        },

        loadCaseSetting: async ({ commit }, url) =>
        {
            commit('setLoading', { action: 'caseSetting', boolean: true });
    
            const response = await Http.get(url);
    
            commit('setLoading', { action: 'caseSetting', boolean: false });

            if (response.status === 200) commit('setCaseSetting', response.data);
    
            return response;
        },

        updateCaseSetting: async ({ commit }, data) =>
        {
            commit('setCaseSetting', data);
        },
    },

    getters:
    {
        ...baseGetters,

        profile: state => state.profile,

        positions: state => state.positions,

        accounts: state => state.accounts,
        
        officials: state => state.officials,

        members: state => state.members,

        officers: state => state.officers,

        caseSetting: state => state.caseSetting,
    },
};
