<template>
    <div class="ap-animate ap-animate-fade-in">

        <action-component />

        <div class="card card-body ap-padding ap-card-content">
        
            <header-component />

            <div class="ap-margin-top">
                <div class="ap-text-center ap-margin-top"
                    v-if="!isLoading('index') && items.length && page.total > 10">

                    <ap-pagination
                        :page="page"/>
                </div>

                <div v-if="!isLoading('index')">
                    <ul class="ap-list ap-list-divider"
                        v-if="items.length">

                        <item-component
                            v-for="(item, index) in items"
                            :key="index"
                            :item="item" />
                    </ul>

                    <ap-card-empty
                        v-else
                        :label="emptyLabel" />
                </div>

                <placeholder-component
                    v-else
                    v-for="index in 5"
                    :key="index" />

                
                <div class="ap-text-center"
                    v-if="!isLoading('index') && items.length && page.total > 10">
                    <ap-pagination
                        :page="page"/>
                </div>
            </div>
        </div>

        <delete-modal v-if="hasResident" />

        <manage-document-modal v-if="hasResident" />

        <generate-id-modal v-if="hasResident" />

        <send-message-modal v-if="hasResident" />

        <send-emergency-message-modal v-if="hasResident" />

        <date-modal />

        <download-modal />

        <main-offcanvas />
    </div>
</template>

<script>
import { mapActions, mapGetters } from 'vuex';

import { Toast } from '@/utils';

import ActionComponent from './content/action';
import HeaderComponent from './content/header';
import ItemComponent from './content/item';
import PlaceholderComponent from './content/placeholder';

import DeleteModal from './components/modals/delete';
import ManageDocumentModal from './components/modals/manage-document';
import GenerateIdModal from './components/modals/generate-id';
import SendMessageModal from './components/modals/send-message';
import SendEmergencyMessageModal from './components/modals/send-emergency-message';
import DateModal from './components/modals/date';
import DownloadModal from './components/modals/download';

import MainOffcanvas from './components/offcanvas/main';

export default
{
    name: 'ListComponent',

    components:
    {
        ActionComponent,
        HeaderComponent,
        ItemComponent,
        PlaceholderComponent,

        DeleteModal,
        ManageDocumentModal,
        GenerateIdModal,
        SendMessageModal,
        SendEmergencyMessageModal,
        DateModal,
        DownloadModal,

        MainOffcanvas,
    },

    data()
    {
        return {
            deleteModal: false,
            manageDocumentModal: false,
            generateIDModal: false,
            sendMessageModal: false,
            sendEmergencyMessageModal: false,
            dateModal: false,
            downloadModal: false,

            mainOffcanvas: false,
        };
    },

    created()
    {
        this.loadList();

        // this.loadTemplates();
    },

    destroyed()
    {
        // this.unsetTemplates();
    },

    computed:
    {
        ...mapGetters({
            items: 'appResident/items',
            isLoading: 'appResident/isLoading',
            page: 'appResident/page',
            resident: 'appResident/selected',
            templates: 'appResident/templates',
        }),

        emptyLabel()
        {
            return Object.keys(this.$route.query).length > 0
                ? 'no search result'
                : 'no records yet';
        },

        hasResident()
        {
            return Object.keys(this.resident).length > 0;
        },
    },

    methods:
    {
        ...mapActions({
            load: 'appResident/load',
            loadPrerequisite: 'appResident/loadPrerequisite',
            unsetTemplates: 'appResident/unsetTemplates',
        }),

        async loadList()
        {
            window.scrollTo(0,0);

            const response = await this.load(this.$route.fullPath);

            if (response.status == 200)
            {

            }
            else if (response.status === 403)
            {
                let message = 'Sorry, you cannot perform this action.';

                Toast.error({
                    message: response.data.error.description
                        ? response.data.error.description
                        : message,
                });
            }
            else if (response.status === 404)
            {
                let message = 'Data not found. Please try again.';

                Toast.error({
                    message: response.data.error.description
                        ? response.data.error.description
                        : message,
                });
            }
            else
            {
                let message = 'Something went wrong. Please try again.';

                Toast.error({
                    message: response.data.error.description
                        ? response.data.error.description
                        : message,
                });
            }
        },

        async loadTemplates()
        {
            this.loadPrerequisite({
                url: `/resident/templates`,
                action: 'templates'
            });
        },

        toggleModal(name, bool)
        {
            this[`${name}Modal`] = bool;
        },

        toggleOffcanvas(name, bool)
        {
            this[`${name}Offcanvas`] = bool;
        },
    },

    watch:
    {
        $route()
        {
            this.loadList();
        },
    },
};
</script>
