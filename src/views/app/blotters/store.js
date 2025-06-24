import {
    baseStates,
    baseMutations,
    baseActions,
    baseGetters,
} from '@/stores/base';

import Http from '@/services';

export const appBlotter = {

    namespaced: true,

    state:
    {
        ...baseStates,

        url: '/blotters',

        activeRange: 'today',
    },

    mutations:
    {
        ...baseMutations,

        setActiveRange: (state, range) => {

            state.activeRange = range;
        },
    },

    actions:
    {
        ...baseActions,

        onSortRange: async ({ commit }, range = 'today') =>
        {
            commit('setActiveRange', range);
        },
    },

    getters:
    {
        ...baseGetters,

        activeRange: state => state.activeRange,
    },
};
