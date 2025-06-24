import { baseStates, baseMutations, baseActions, baseGetters } from '@/stores/base';

export const adminSmsCredit = {

    namespaced: true,

    state:
    {
        ...baseStates,

        url: '/administration/sms-credits',

        smsTransaction: {},
    },

    mutations:
    {
        ...baseMutations,

        setSmsTransaction: (state, item) =>
        {
            state.smsTransaction = item;
        },
    },

    actions:
    {
        ...baseActions,

        selectSmsTransaction: ({ commit }, item) =>
        {
            commit('setSmsTransaction', item);
        },
    },

    getters:
    {
        ...baseGetters,

        smsTransaction: state => state.smsTransaction,
    },
};
