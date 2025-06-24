<template>
    <div class="ap-margin-top">

        <ap-grid :gutter="'small'">
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                
                <profile-component />

            </div>
            <div class="ap-width-1-1@s ap-width-2-3@m ap-width-2-3@l">

                <div class="ap-subnav-wrapper">
                    <ul class="ap-subnav ap-subnav-default ap-subnav-horizontal-scroll">
                        <li :class="{ 'ap-active': activeTab === 'preview' }">
                            <a class="ap-point"
                                :class="{ 'ap-text-bold': activeTab === 'preview' }"
                                @click="switchTab('preview')">
                                <i class="lni lni-user ap-margin-small-right"></i> DOCUMENT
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
                        <li :class="{ 'ap-active': activeTab === 'preview' }">

                            <preview-component v-if="activeTab == 'preview'" />

                        </li>
                        
                        <li :class="{ 'ap-active': activeTab === 'activities' }">

                            <activities-component v-if="activeTab == 'activities'" />

                        </li>

                    </ul>
                </div>
            </div>
        </ap-grid>

        <delete-modal v-if="hasDocument" />

        <download-modal v-if="hasDocument" />

        <manage-document-modal v-if="hasDocument" />

    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import ProfileComponent from './content/profile';
import PreviewComponent from './content/preview';
import ActivitiesComponent from './content/activities';

import DeleteModal from './components/modals/delete';
import DownloadModal from './components/modals/download';
import ManageDocumentModal from './components/modals/manage-document';

export default
{
    name: 'Main',

    components:
    {
        ProfileComponent,
        PreviewComponent,
        ActivitiesComponent,

        DeleteModal,
        DownloadModal,
        ManageDocumentModal,
    },

    data()
    {
        return {
            errors: {},

            activeTab: 'preview',
            
            downloadModal: false,
            deleteModal: false,
            manageDocumentModal: false,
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
            document: 'appDocument/selected',
            isLoading: 'appDocument/isLoading',
        }),

        hasDocument()
        {
            return Object.keys(this.document).length > 0;
        },
    },

    methods:
    {
        ...mapActions({
            show: 'appDocument/show',
        }),

        async load()
        {
            await this.show(`/document/${this.$route.params.code}`);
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
