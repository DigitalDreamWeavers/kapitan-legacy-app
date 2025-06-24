<template>
    <div class="ap-animate ap-animate-fade-in ap-padding-small">

        <header-component />

        <div
            v-if="!isLoading('index')"
            class="ap-card-content">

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

            <div class="ap-margin-top ap-text-center"
                v-if="!isLoading('index') && nextPage">
                <hr>
                <ap-button
                    @click="onLoadMore()"
                    :color="'primary'"
                    :rounded="true"
                    :loading="isLoading('more')">
                    Load More
                </ap-button>
            </div>
        </div>

        <placeholder-component
            v-else
            v-for="index in 5"
            :key="index" />


        <print-modal v-if="hasProceeding" />

        <delete-modal v-if="hasProceeding" />

    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import HeaderComponent from './content/header';
import ItemComponent from './content/item';
import PlaceholderComponent from './content/placeholder';

import PrintModal from './components/modals/print';
import DeleteModal from './components/modals/delete';

export default
{
    name: 'CaseProceeding',

    components:
    {
        HeaderComponent,
        ItemComponent,
        PlaceholderComponent,

        PrintModal,
        DeleteModal,
    },

    data()
    {
        return {
            printModal: false,
            deleteModal: false,
        };
    },

    created()
    {
        window.scrollTo(0,0);
        
        this.onLoad(`/case/${this.$route.params.code}/proceedings`);
    },

    destroyed()
    {
        this.unset();
    },
    
    computed:
    {
        ...mapGetters({
            items: 'appCaseProceeding/items',
            isLoading: 'appCaseProceeding/isLoading',
            page: 'appCaseProceeding/page',
            proceeding: 'appCaseProceeding/selected',
        }),

        hasProceeding()
        {
            return Object.keys(this.proceeding).length > 0;
        },

        emptyLabel()
        {
            return Object.keys(this.$route.query).length > 0
                ? 'no search result'
                : 'no record yet';
        },

        nextPage()
        {
            return this.page.nextPage
                ? this.page.nextPage.replace(
                    `${process.env.APP_API_URL}/${process.env.APP_API_VERSION}`,
                    '')
                : null;
        },
    },

    methods:
    {
        ...mapActions({
            load: 'appCaseProceeding/load',
            loadMore: 'appCaseProceeding/loadMore',
            unset: 'appCaseProceeding/unsetItems',
        }),

        async onLoad(url)
        {
            await this.load(url);
        },

        async onLoadMore()
        {
            await this.loadMore(this.nextPage);
        },

        toggleModal(name, bool)
        {
            this[`${name}Modal`] = bool;
        },
    },
};
</script>
