<template>
    <div>

        <ap-grid :gutter="'small'">
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">

                <profile-component />

            </div>

            <div class="ap-width-1-1@s ap-width-2-3@m ap-width-2-3@l">
                <div class="ap-subnav-wrapper">
                    <ul class="ap-subnav ap-subnav-default ap-subnav-horizontal-scroll">
                        <li :class="{ 'ap-active': activeTab === 'details' }">
                            <a class="ap-point"
                                :class="{ 'ap-text-bold': activeTab === 'details' }"
                                @click="switchTab('details')">
                                <i class="lni lni-bolt ap-margin-small-right"></i> DETAILS
                            </a>
                        </li>
                    </ul>
                </div>

                <div class="card card-body ap-padding">
                    <ul class="ap-switcher">
                        <li :class="{ 'ap-active': activeTab === 'details'}">

                            <details-component v-if="activeTab === 'details'" />

                        </li>
                    </ul>
                </div>

            </div>
        </ap-grid>

        <update-status-modal v-if="hasAccount" />

        <delete-modal v-if="hasAccount" />
    </div>
</template>

<script>
import { mapActions, mapGetters } from 'vuex';

import ProfileComponent from './content/profile';
import DetailsComponent from './content/details';

import UpdateStatusModal from './components/modals/update-status';
import DeleteModal from './components/modals/delete';

export default
{
    name: 'ViewComponent',

    components:
    {
        ProfileComponent,
        DetailsComponent,

        UpdateStatusModal,
        DeleteModal,
    },

    data()
    {
        return {
            activeTab: 'details',

            updateStatusModal: false,
            deleteModal: false,
        };
    },

    created()
    {
        this.load();
    },

    computed:
    {
        ...mapGetters({
            account: 'adminCaseType/selected',
            isLoading: 'adminCaseType/isLoading',
        }),

        hasAccount()
        {
            return Object.keys(this.account).length > 0;
        },
    },
    
    methods:
    {
        ...mapActions({
            show: 'adminCaseType/show',
        }),

        async load()
        {
            await this.show(`/administration/case-type/${this.$route.params.code}`);
        },

        switchTab(tab)
        {
            this.activeTab = tab;
        },

        toggleModal(name, bool)
        {
            this[`${name}Modal`] = bool;
        },
    },
};
</script>
