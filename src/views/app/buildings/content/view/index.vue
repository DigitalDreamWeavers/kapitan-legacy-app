<template>
    <div class="ap-animate ap-animate-fade-in">

        <ap-grid :gutter="'small'">

            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">

                <profile-component />

            </div>

            <div class="ap-width-1-1@s ap-width-2-3@m ap-width-2-3@l">

                <div class="ap-subnav-wrapper">
                    <ul class="ap-subnav ap-subnav-default ap-subnav-horizontal-scroll">
                        <li :class="{ 'ap-active': activeTab === 'information' }">
                            <a class="ap-point"
                                :class="{ 'ap-text-bold': activeTab === 'information' }"
                                @click="switchTab('information')">
                                <i class="lni lni-user ap-margin-small-right"></i> LOT/BUILDING INFO
                            </a>
                        </li>
                        <li :class="{ 'ap-active': activeTab === 'documents' }">
                            <a class="ap-point"
                                :class="{ 'ap-text-bold': activeTab === 'documents' }"
                                @click="switchTab('documents')">
                                <i class="lni lni-certificate ap-margin-small-right"></i> GENERATED DOCUMENTS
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
                        <li :class="{ 'ap-active': activeTab === 'information' }">

                            <information-component v-if="activeTab == 'information'" />

                        </li>

                        <li :class="{ 'ap-active': activeTab === 'documents' }">

                            <documents-component v-if="activeTab == 'documents'" />

                        </li>
                        
                        <li :class="{ 'ap-active': activeTab === 'activities' }">

                            <activities-component v-if="activeTab == 'activities'" />

                        </li>

                    </ul>
                </div>
            </div>

        </ap-grid>

        <delete-modal v-if="hasBuilding" />

        <manage-document-modal v-if="hasBuilding" />

        <update-photo-modal v-if="hasBuilding" />

        <send-message-modal v-if="hasBuilding" />

    </div>
</template>

<script>
import { mapActions, mapGetters } from 'vuex';

import ProfileComponent from './content/profile';
import InformationComponent from './content/information';
import ActivitiesComponent from './content/activities';
import DocumentsComponent from './content/documents';

import DeleteModal from './components/modals/delete';
import ManageDocumentModal from './components/modals/manage-document';
import UpdatePhotoModal from './components/modals/update-photo';
import SendMessageModal from './components/modals/send-message';

export default
{
    name: 'ViewComponent',

    components:
    {
        ProfileComponent,
        InformationComponent,
        ActivitiesComponent,
        DocumentsComponent,

        DeleteModal,
        ManageDocumentModal,
        UpdatePhotoModal,
        SendMessageModal,
    },

    data()
    {
        return {
            activeTab: 'information',

            deleteModal: false,
            manageDocumentModal: false,
            updatePhotoModal: false,
            sendMessageModal: false,
        };
    },

    created()
    {
        window.scrollTo(0,0);
        
        this.load();

        // this.loadTemplates();
    },

    computed:
    {
        ...mapGetters({
            building: 'appBuilding/selected',
            isLoading: 'appBuilding/isLoading',
            templates: 'appBuilding/templates',
        }),

        hasBuilding()
        {
            return Object.keys(this.building).length > 0;
        },
    },
    
    methods:
    {
        ...mapActions({
            show: 'appBuilding/show',
            loadPrerequisite: 'appResident/loadPrerequisite',
            unsetTemplates: 'appResident/unsetTemplates',
        }),

        async load()
        {
            await this.show(`/building/${this.$route.params.code}`);
        },

        async loadTemplates()
        {
            this.loadPrerequisite({
                url: '/building/templates',
                action: 'templates'
            });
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
}
</script>