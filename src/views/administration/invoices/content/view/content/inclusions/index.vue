<template>
    <div class="ap-animate ap-animate-fade-in ap-margin-top">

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
            v-for="index in 3"
            :key="index" />

        <create-modal />

        <update-modal v-if="hasInclusion" />

        <delete-modal v-if="hasInclusion" />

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

export default
{
    name: 'InvoiceInclusion',

    components:
    {
        HeaderComponent,
        ItemComponent,
        PlaceholderComponent,

        CreateModal,
        UpdateModal,
        DeleteModal,
    },

    data()
    {
        return {
            createModal: false,
            updateModal: false,
            deleteModal: false,
        };
    },

    created()
    {
        window.scrollTo(0,0);
        
        this.onLoad(`/administration/invoice/${this.$route.params.code}/inclusions`);
    },

    destroyed()
    {
        this.unset();
    },
    
    computed:
    {
        ...mapGetters({
            items: 'adminInvoiceInclusion/items',
            isLoading: 'adminInvoiceInclusion/isLoading',
            page: 'adminInvoiceInclusion/page',
            inclusion: 'adminInvoiceInclusion/selected',
        }),

        hasInclusion()
        {
            return Object.keys(this.inclusion).length > 0;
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
            load: 'adminInvoiceInclusion/load',
            loadMore: 'adminInvoiceInclusion/loadMore',
            unset: 'adminInvoiceInclusion/unsetItems',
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
