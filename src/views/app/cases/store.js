import {
    baseStates,
    baseMutations,
    baseActions,
    baseGetters,
} from '@/stores/base';

import Http from '@/services';

export const appCase = {

    namespaced: true,

    state:
    {
        ...baseStates,

        url: '/cases',

        activeRange: 'today',

        activeFilter: 'all',

        officials: [],
        officialsLoading: false,

        members: [],
        membersLoading: false,

        officers: [],
        officersLoading: false,

        templates: [],
        templatesLoading: false,
    },

    mutations:
    {
        ...baseMutations,

        setActiveRange: (state, range) => {

            state.activeRange = range;
        },

        setActiveFilter: (state, filter) => {

            state.activeFilter = filter;
        },

        setPrerequisite: (state, module) =>
        {
            state[module.state] = module.items;
        },
    },

    actions:
    {
        ...baseActions,

        onSortRange: async ({ commit }, range = 'today') =>
        {
            commit('setActiveRange', range);
        },

        onSetFilter: async ({ commit }, filter = 'all') =>
        {
            commit('setActiveFilter', filter);
        },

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

        activeRange: state => state.activeRange,

        activeFilter: state => state.activeFilter,

        officials: state => state.officials,

        members: state => state.members,

        officers: state => state.officers,

        templates: state => state.templates,
    },
};
