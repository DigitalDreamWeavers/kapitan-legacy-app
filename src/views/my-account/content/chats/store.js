import { baseStates, baseMutations, baseActions, baseGetters } from '@/stores/base';

export const myAccountChat = {

    namespaced: true,

    state:
    {
        ...baseStates,

        selectedCode: '',
    },

    mutations:
    {
        ...baseMutations,

        updateSelectedCode: (state, code) =>
        {
            state.selectedCode = code;
        },
    },

    actions:
    {
        ...baseActions,

        removeByCode: ({ commit, state }, code) =>
        {
            let item = state.items.find(row => row.slug.code == code);

            if (item) commit('remove', item);
        },

        selectCode: ({ commit }, code) =>
        {
            commit('updateSelectedCode', code);
        },
    },

    getters:
    {
        ...baseGetters,

        selectedCode: state => state.selectedCode,
    },
};
