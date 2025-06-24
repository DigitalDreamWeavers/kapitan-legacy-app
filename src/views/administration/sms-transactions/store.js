import { baseStates, baseMutations, baseActions, baseGetters } from '@/stores/base';

export const adminSmsTransaction = {

    namespaced: true,

    state:
    {
        ...baseStates,

        url: '/administration/sms-transactions',

        smsTransaction: {},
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
        ...baseGetters,
    },
};
