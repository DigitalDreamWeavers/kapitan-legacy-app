<template>
    <div class="ap-animate ap-animate-fade-in ap-margin-medium-top">

        <header-component />

        <div
            v-if="!isLoading('index')">

            <ul class="ap-list ap-list-divider"
                v-if="items.length">
                <item-component 
                    v-for="(item, index) in items"
                    :key="index"
                    :item="item"/>
            </ul>
            <ap-card-empty
                v-else
                :label="emptyLabel"/>
        </div>

        <placeholder-component
            v-else
            v-for="index in 5"
            :key="index" />

        <create-modal />

        <update-modal v-if="hasAttachment" />

        <delete-modal v-if="hasAttachment" />
        
        <view-modal v-if="hasAttachment" />

    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import HeaderComponent from './content/header';
import ItemComponent from './content/item';
import PlaceholderComponent from './content/placeholder';

import CreateModal from './components/modals/create';
import UpdateModal from './components/modals/update';
import DeleteModal from './components/modals/delete';
import ViewModal from './components/modals/view';

export default
{
    name: 'InvoiceAttachments',

    components:
    {
        HeaderComponent,
        ItemComponent,
        PlaceholderComponent,

        CreateModal,
        UpdateModal,
        DeleteModal,
        ViewModal,
    },

    data()
    {
        return {
            createModal: false,
            updateModal: false,
            deleteModal: false,
            viewModal: false,
        };
    },

    created()
    {
        window.scrollTo(0,0);
        
        this.onLoad(`/administration/invoice/${this.$route.params.code}/attachments`);
    },

    destroyed()
    {
        this.unset();
    },
    
    computed:
    {
        ...mapGetters({
            items: 'adminInvoiceAttachment/items',
            isLoading: 'adminInvoiceAttachment/isLoading',
            page: 'adminInvoiceAttachment/page',
            attachment: 'adminInvoiceAttachment/selected',
        }),

        hasAttachment()
        {
            return Object.keys(this.attachment).length > 0;
        },

        emptyLabel()
        {
            return Object.keys(this.$route.query).length > 0
                ? 'no search result'
                : 'no record yet';
        },
    },

    methods:
    {
        ...mapActions({
            load: 'adminInvoiceAttachment/load',
            loadMore: 'adminInvoiceAttachment/loadMore',
            unset: 'adminInvoiceAttachment/unsetItems',
        }),

        async onLoad(url)
        {
            await this.load(url);
        },

        toggleModal(name, bool)
        {
            this[`${name}Modal`] = bool;
        },
    },
};
</script>
