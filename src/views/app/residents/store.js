import {
    baseStates,
    baseMutations,
    baseActions,
    baseGetters,
} from '@/stores/base';

import Http from '@/services';

export const appResident = {

    namespaced: true,

    state:
    {
        ...baseStates,

        url: '/residents',

        provinces: [],
        provincesLoading: false,

        cities: [],
        citiesLoading: false,

        barangays: [],
        barangaysLoading: false,

        templates: [],
        templatesLoading: false,

        checkingResident: {},
    },

    mutations:
    {
        ...baseMutations,

        setPrerequisite: (state, module) =>
        {
            state[module.state] = module.items;
        },

        setCheckingResident: (state, item) =>
        {
            state.checkingResident = item;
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

        unsetTemplates: ({ commit }) =>
        {
            commit('setPrerequisite', { items: []});
        },

        selectCheckingResident: ({ commit }, item) =>
        {
            commit('setCheckingResident', item);
        },
    },

    getters:
    {
        ...baseGetters,

        provinces: state => state.provinces,

        cities: state => state.cities,

        barangays: state => state.barangays,

        templates: state => state.templates,

        checkingResident: state => state.checkingResident,
    },
};
