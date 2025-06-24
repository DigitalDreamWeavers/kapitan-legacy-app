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
                                <i class="lni lni-user ap-margin-small-right"></i> PERSONAL INFO
                            </a>
                        </li>
                        <li :class="{ 'ap-active': activeTab === 'cases' }">
                            <a class="ap-point"
                                :class="{ 'ap-text-bold': activeTab === 'cases' }"
                                @click="switchTab('cases')">
                                <i class="lni lni-folder ap-margin-small-right"></i> ASSOCIATED CASES
                            </a>
                        </li>
                        <li :class="{ 'ap-active': activeTab === 'documents' }">
                            <a class="ap-point"
                                :class="{ 'ap-text-bold': activeTab === 'documents' }"
                                @click="switchTab('documents')">
                                <i class="lni lni-certificate ap-margin-small-right"></i> GENERATED DOCUMENTS
                            </a>
                        </li>
                        <li :class="{ 'ap-active': activeTab === 'relatives' }">
                            <a class="ap-point"
                                :class="{ 'ap-text-bold': activeTab === 'relatives' }"
                                @click="switchTab('relatives')">
                                <i class="lni lni-users ap-margin-small-right"></i> FAMILY/RELATIVES
                            </a>
                        </li>
                        <!-- <li :class="{ 'ap-active': activeTab === 'attachments' }">
                            <a class="ap-point"
                                :class="{ 'ap-text-bold': activeTab === 'attachments' }"
                                @click="switchTab('attachments')">
                                <i class="lni lni-files ap-margin-small-right"></i> ATTACHMENTS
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
                        <li :class="{ 'ap-active': activeTab === 'information' }">

                            <information-component v-if="activeTab == 'information'" />

                        </li>

                        <li :class="{ 'ap-active': activeTab === 'documents' }">

                            <documents-component v-if="activeTab == 'documents'" />

                        </li>

                        <li :class="{ 'ap-active': activeTab === 'relatives' }">

                            <relatives-component v-if="activeTab == 'relatives'" />

                        </li>

                        <li :class="{ 'ap-active': activeTab === 'cases' }">

                            <cases-component v-if="activeTab == 'cases'" />

                        </li>

                        <!-- <li :class="{ 'ap-active': activeTab === 'attachments' }">

                            <attachments-component v-if="activeTab == 'attachments'" />

                        </li> -->
                        
                        <li :class="{ 'ap-active': activeTab === 'activities' }">

                            <activities-component v-if="activeTab == 'activities'" />

                        </li>

                    </ul>
                </div>
            </div>
        </ap-grid>

        <update-photo-modal v-if="hasResident" />

        <delete-modal v-if="hasResident" />

        <update-left-thumbmark-modal v-if="hasResident" />

        <update-right-thumbmark-modal v-if="hasResident" />

        <manage-document-modal v-if="hasResident" />

        <generate-id-modal v-if="hasResident" />

        <send-message-modal v-if="hasResident" />

        <send-emergency-message-modal v-if="hasResident" />

    </div>
</template>

<script>
import { mapActions, mapGetters } from 'vuex';

import { FingerPrintAPI } from '@/utils/fingerprint';

import ProfileComponent from './content/profile';
import InformationComponent from './content/information';
import CasesComponent from './content/cases';
import DocumentsComponent from './content/documents';
import RelativesComponent from './content/relatives';
import AttachmentsComponent from './content/attachments';
import ActivitiesComponent from './content/activities';

import ManageDocumentModal from './components/modals/manage-document';
import GenerateIdModal from './components/modals/generate-id';
import UpdatePhotoModal from './components/modals/update-photo';
import UpdateLeftThumbmarkModal from './components/modals/update-left-thumbmark';
import UpdateRightThumbmarkModal from './components/modals/update-right-thumbmark';
import DeleteModal from './components/modals/delete';
import SendMessageModal from './components/modals/send-message';
import SendEmergencyMessageModal from './components/modals/send-emergency-message';

export default
{
    name: 'ViewComponent',

    components:
    {
        ProfileComponent,
        InformationComponent,
        CasesComponent,
        DocumentsComponent,
        RelativesComponent,
        AttachmentsComponent,
        ActivitiesComponent,

        UpdatePhotoModal,
        UpdateLeftThumbmarkModal,
        UpdateRightThumbmarkModal,
        ManageDocumentModal,
        GenerateIdModal,
        DeleteModal,
        SendMessageModal,
        SendEmergencyMessageModal,
    },

    data()
    {
        return {
            activeTab: 'information',

            manageDocumentModal: false,
            updatePhotoModal: false,
            updateLeftThumbmarkModal: false,
            updateRightThumbmarkModal: false,
            deleteModal: false,
            generateIDModal: false,
            sendMessageModal: false,
            sendEmergencyMessageModal: false,

            reader: '',
        };
    },

    created()
    {
        window.scrollTo(0,0);

        this.load();

        this.initialize();

        // this.loadTemplates();
    },

    destroyed()
    {
        this.reader.stopAcquisition();

        // this.unsetTemplates();
    },

    computed:
    {
        ...mapGetters({
            resident: 'appResident/selected',
            isLoading: 'appResident/isLoading',
            templates: 'appResident/templates',
        }),

        hasResident()
        {
            return Object.keys(this.resident).length > 0;
        },
    },
    
    methods:
    {
        ...mapActions({
            show: 'appResident/show',
            loadPrerequisite: 'appResident/loadPrerequisite',
            unsetTemplates: 'appResident/unsetTemplates',
        }),

        async load()
        {
            await this.show(`/resident/${this.$route.params.code}`);
        },

        async loadTemplates()
        {
            this.loadPrerequisite({
                url: '/resident/templates',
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

        initialize()
        {
            this.reader = new FingerPrintAPI();

            this.reader.startAcquisition();
        },
    },
}
</script>