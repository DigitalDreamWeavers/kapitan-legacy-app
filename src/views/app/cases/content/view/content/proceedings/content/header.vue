<template>
    <div class="ap-margin">
        <ap-grid
            :gutter="'small'">
            <div class="ap-width-expand">

            </div>
            <div class="ap-text-right"
                v-if="!isLoading('index')">
                <ap-button
                    :color="'primary'"
                    :size="'small'"
                    :rounded="true"
                    :outline="caseLevel != 'ALL'"
                    @click="setCaseLevel('ALL')">
                    ALL
                </ap-button>
                <ap-button
                    :color="'primary'"
                    :size="'small'"
                    :rounded="true"
                    :outline="caseLevel != 'MEDIATION'"
                    @click="setCaseLevel('MEDIATION')">
                    MEDIATION
                </ap-button>
                <ap-button
                    :color="'primary'"
                    :size="'small'"
                    :rounded="true"
                    :outline="caseLevel != 'CONCILIATION'"
                    @click="setCaseLevel('CONCILIATION')">
                    CONCILIATION
                </ap-button>
                <ap-button
                    :color="'primary'"
                    :size="'small'"
                    :rounded="true"
                    :outline="caseLevel != 'CFA'"
                    @click="setCaseLevel('CFA')">
                    CFA
                </ap-button>
            </div>
        </ap-grid>
    </div>
</template>

<script>
import { mapGetters } from 'vuex';

export default
{
    name: 'Header',

    data()
    {
        return {
            caseLevel: 'ALL'
        };
    },

    created()
    {
        this.setCaseLevel('ALL');
    },

    computed:
    {
        ...mapGetters({
            items: 'appCaseProceeding/items',
            isLoading: 'appCaseProceeding/isLoading',
            page: 'appCaseProceeding/page',
        }),

        filterCaseLevel()
        {
            if (this.$route.query.hasOwnProperty('filter[caseLevel]') && this.$route.query['filter[caseLevel]'])
            {
                const caseLevel = this.$route.query['filter[caseLevel]'];

                return caseLevel;
            }

            return 'ALL';
        },
    },

    methods:
    {
        setCaseLevel(caseLevel = 'ALL')
        {
            if (caseLevel == 'MEDIATION')
            {
                this.$parent.onLoad(`/case/${this.$route.params.code}/proceedings?filter[caseLevel]=MEDIATION`);
            }
            else if (caseLevel == 'CONCILIATION')
            {
                this.$parent.onLoad(`/case/${this.$route.params.code}/proceedings?filter[caseLevel]=CONCILIATION`);
            }
            else if (caseLevel == 'CFA')
            {
                this.$parent.onLoad(`/case/${this.$route.params.code}/proceedings?filter[caseLevel]=CFA`);
            }
            else
            {
                this.$parent.onLoad(`/case/${this.$route.params.code}/proceedings`);
            }

            this.caseLevel = caseLevel;
        },

        openModal(name)
        {
            this.$parent.toggleModal(name, true);
        },
    },
};
</script>
