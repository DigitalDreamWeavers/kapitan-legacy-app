<template>
    <div class="ap-animate ap-animate-fade-in">
        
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
                                <i class="lni lni-user ap-margin-small-right"></i> DETAILS
                            </a>
                        </li>
                        <li :class="{ 'ap-active': activeTab === 'activities' }">
                            <a class="ap-point"
                                :class="{ 'ap-text-bold': activeTab === 'activities' }"
                                @click="switchTab('activities')">
                                <i class="lni lni-bolt ap-margin-small-right"></i> ACTIVITIES
                            </a>
                        </li>
                    </ul>
                </div>

                <div class="card card-body ap-card-content">

                    <ul class="ap-switcher">
                        <li :class="{ 'ap-active': activeTab === 'details' }">

                            <details-component v-if="activeTab == 'details'" />

                        </li>

                        <li :class="{ 'ap-active': activeTab === 'activities' }">

                            <activities-component v-if="activeTab == 'activities'" />

                        </li>

                    </ul>
                </div>

            </div>
        </ap-grid>

        <delete-modal v-if="hasBlotter" />

        <send-complainant-message-modal v-if="hasBlotter" />

        <send-respondent-message-modal v-if="hasBlotter" />
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import ProfileComponent from './content/profile';
import DetailsComponent from './content/details';
import ActivitiesComponent from './content/activities';

import DeleteModal from './components/modals/delete';
import SendComplainantMessageModal from './components/modals/send-complainant-message';
import SendRespondentMessageModal from './components/modals/send-respondent-message';

export default
{
    name: 'ViewComponent',

    components:
    {
        ProfileComponent,
        DetailsComponent,
        ActivitiesComponent,

        DeleteModal,

        SendComplainantMessageModal,
        SendRespondentMessageModal,
    },

    data()
    {
        return {
            activeTab: 'details',

            deleteModal: false,
            sendComplainantMessageModal: false,
            sendRespondentMessageModal: false,
        };
    },

    created()
    {
        window.scrollTo(0,0);

        this.load();
    },

    computed:
    {
        ...mapGetters({
            blotter: 'appBlotter/selected',
            isLoading: 'appBlotter/isLoading',
        }),

        hasBlotter()
        {
            return Object.keys(this.blotter).length > 0;
        },
    },
    
    methods:
    {
        ...mapActions({
            show: 'appBlotter/show',
        }),

        async load()
        {
            await this.show(`/blotter/${this.$route.params.code}`);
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
