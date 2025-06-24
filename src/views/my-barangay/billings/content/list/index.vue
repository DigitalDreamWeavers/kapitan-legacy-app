<template>
    <div class="ap-animate ap-animate-fade-in">

        <header-component />

        <div class="card card-body ap-padding ap-card-content">
            <div class="ap-text-center ap-margin-top"
                v-if="!isLoading('index') && items.length && page.total > 10">

                <ap-pagination
                    :page="page"/>
            </div>

            <div v-if="!isLoading('index')">
                <ul class="ap-list ap-list-divider-bottom"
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

        <download-modal v-if="hasBilling" />

        <view-attachment-modal v-if="hasAttachment" />

        <delete-attachment-modal v-if="hasAttachment" />

        <create-attachment-modal v-if="hasBilling" />

        <main-offcanvas />
    </div>
</template>

<script>
import { mapActions, mapGetters } from 'vuex';

import HeaderComponent from './content/header';
import ItemComponent from './content/item';
import PlaceholderComponent from './content/placeholder';

import DownloadModal from './components/modals/download';
import ViewAttachmentModal from './components/modals/view-attachment';
import DeleteAttachmentModal from './components/modals/delete-attachment';
import CreateAttachmentModal from './components/modals/create-attachment';

import MainOffcanvas from './components/offcanvas/main';

export default
{
    name: 'ListComponent',

    components:
    {
        HeaderComponent,
        ItemComponent,
        PlaceholderComponent,

        DownloadModal,
        ViewAttachmentModal,
        DeleteAttachmentModal,
        CreateAttachmentModal,

        MainOffcanvas,
    },

    data()
    {
        return {
            downloadModal: false,
            viewAttachmentModal: false,
            deleteAttachmentModal: false,
            createAttachmentModal: false,

            mainOffcanvas: false,
        };
    },

    created()
    {
        this.onLoad();
    },

    computed:
    {
        ...mapGetters({
            items: 'myBarangayBilling/items',
            isLoading: 'myBarangayBilling/isLoading',
            page: 'myBarangayBilling/page',
            billing: 'myBarangayBilling/selected',
            attachment: 'myBarangayBillingAttachment/selected'
        }),

        emptyLabel()
        {
            return Object.keys(this.$route.query).length > 0
                ? 'no search result'
                : 'no records yet';
        },

        hasBilling()
        {
            return Object.keys(this.billing).length > 0;
        },

        hasAttachment()
        {
            return Object.keys(this.attachment).length > 0;
        },

        nextPage()
        {
            return this.page.nextPage
                ? this.page.nextPage.replace(
                    `${process.env.APP_API_URL}/${process.env.APP_API_VERSION}`,
                    '')
                : null;
        },

        fullPath()
        {
            return this.$route.fullPath.replace(
                '/barangay/billings',
                '/my-barangay/billings'
            );
        },
    },

    methods:
    {
        ...mapActions({
            load: 'myBarangayBilling/load',
        }),

        async onLoad()
        {
            window.scrollTo(0,0);

            await this.load(this.fullPath);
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
            this.onLoad();
        },
    },
};
</script>
