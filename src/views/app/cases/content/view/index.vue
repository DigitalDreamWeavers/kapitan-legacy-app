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
                                <i class="lni lni-user ap-margin-small-right"></i> CASE DETAILS
                            </a>
                        </li>
                        <!-- <li :class="{ 'ap-active': activeTab === 'proceedings' }">
                            <a class="ap-point"
                                :class="{ 'ap-text-bold': activeTab === 'proceedings' }"
                                @click="switchTab('proceedings')">
                                <i class="lni lni-empty-file ap-margin-small-right"></i> PROCEEDINGS
                            </a>
                        </li> -->
                        <!-- <li :class="{ 'ap-active': activeTab === 'settlements' }">
                            <a class="ap-point"
                                :class="{ 'ap-text-bold': activeTab === 'settlements' }"
                                @click="switchTab('settlements')">
                                <i class="lni lni-empty-file ap-margin-small-right"></i> SETTLEMENTS
                            </a>
                        </li> -->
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

                            <hr>

                            <documents-component v-if="activeTab == 'details'" />

                        </li>

                        <li :class="{ 'ap-active': activeTab === 'documents' }">

                            <documents-component v-if="activeTab == 'documents'" />

                        </li>

                        <!-- <li :class="{ 'ap-active': activeTab === 'proceedings' }">

                            <proceedings-component v-if="activeTab == 'proceedings'" />

                        </li> -->

                        <!-- <li :class="{ 'ap-active': activeTab === 'settlements' }">

                            <settlements-component v-if="activeTab == 'settlements'" />

                        </li> -->
                        
                        <li :class="{ 'ap-active': activeTab === 'activities' }">

                            <activities-component v-if="activeTab == 'activities'" />

                        </li>

                    </ul>
                </div>

            </div>
        </ap-grid>

        <delete-modal v-if="hasCase" />

        <manage-document-modal v-if="hasCase" />

        <send-complainant-message-modal v-if="hasCase" />

        <send-respondent-message-modal v-if="hasCase" />
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import ProfileComponent from './content/profile';
import DetailsComponent from './content/details';
import DocumentsComponent from './content/documents';
import ProceedingsComponent from './content/proceedings';
import SettlementsComponent from './content/settlements';
import ActivitiesComponent from './content/activities';

import DeleteModal from './components/modals/delete';
import ManageDocumentModal from './components/modals/manage-document';

import SendComplainantMessageModal from './components/modals/send-complainant-message';
import SendRespondentMessageModal from './components/modals/send-respondent-message';

export default
{
    name: 'ViewComponent',

    components:
    {
        ProfileComponent,
        DetailsComponent,
        DocumentsComponent,
        ProceedingsComponent,
        SettlementsComponent,
        ActivitiesComponent,

        DeleteModal,
        ManageDocumentModal,

        SendComplainantMessageModal,
        SendRespondentMessageModal,
    },

    data()
    {
        return {
            activeTab: 'details',

            deleteModal: false,
            manageDocumentModal: false,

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
            brgyCase: 'appCase/selected',
            isLoading: 'appCase/isLoading',
        }),

        hasCase()
        {
            return Object.keys(this.brgyCase).length > 0;
        },
    },
    
    methods:
    {
        ...mapActions({
            show: 'appCase/show',
            loadPrerequisite: 'appCase/loadPrerequisite',
        }),

        async load()
        {
            await this.show(`/case/${this.$route.params.code}`);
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
