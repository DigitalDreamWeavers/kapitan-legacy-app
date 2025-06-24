import {
    baseStates,
    baseMutations,
    baseActions,
    baseGetters,
} from '@/stores/base';

import Http from '@/services';

export const adminBarangay = {

    namespaced: true,

    state:
    {
        ...baseStates,

        url: '/administration/barangays',

        provinces: [],
        provincesLoading: false,

        cities: [],
        citiesLoading: false,

        barangays: [],
        barangaysLoading: false,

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

        invoiceSetting: {},
        invoiceSettingLoading: false,

        smsSetting: {},
        smsSettingLoading: false,

        loginSetting: {},
        loginSettingLoading: false,

        dataSetting: {},
        dataSettingLoading: false,
    },

    mutations:
    {
        ...baseMutations,

        setPrerequisite: (state, module) =>
        {
            state[module.state] = module.items;
        },

        setCaseSetting: (state, data) =>
        {
            state.caseSetting = data;
        },

        setSetting: (state, module) =>
        {
            state[module.state] = module.data;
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

        loadSetting: async ({ commit }, module) =>
        {
            commit('setLoading', { action: module.action, boolean: true });
    
            const response = await Http.get(module.url);
    
            commit('setLoading', { action: module.action, boolean: false });

            if (response.status === 200) commit('setSetting', { state: module.action, data: response.data });
    
            return response;
        },

        updateSetting: async ({ commit }, module) =>
        {
            commit('setSetting', module);
        },
    },

    getters:
    {
        ...baseGetters,

        provinces: state => state.provinces,

        cities: state => state.cities,

        barangays: state => state.barangays,

        positions: state => state.positions,

        accounts: state => state.accounts,

        officials: state => state.officials,

        members: state => state.members,
        
        officers: state => state.officers,

        caseSetting: state => state.caseSetting,

        invoiceSetting: state => state.invoiceSetting,

        smsSetting: state => state.smsSetting,

        loginSetting: state => state.loginSetting,

        dataSetting: state => state.dataSetting,
    },
};
