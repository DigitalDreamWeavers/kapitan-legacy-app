<template>
    <div class="ap-animate ap-animate-fade-in">

        <header-component />

        <div class="ap-text-center ap-margin-top"
            v-if="items.length && page.total > 10">

            <ap-pagination
                :page="page"/>
        </div>

        <div
            v-if="!isLoading('index')">

            <div v-if="items.length">
                <ap-grid :gutter="'small'">
                    <item-component 
                        v-for="(item, index) in items"
                        :key="index"
                        :item="item"/>
                </ap-grid>
            </div>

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

        <div v-else>
            <placeholder-component
                v-for="index in 5"
                :key="index" />
        </div>
        

        <create-modal />

        <update-modal v-if="hasAttachment" />

        <delete-modal v-if="hasAttachment" />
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
    name: 'ResidentAttachment',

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
        }
    },

    created()
    {
        window.scrollTo(0,0);
        
        this.onLoad();
    },

    destroyed()
    {
        this.unset();
    },
    
    computed:
    {
        ...mapGetters({
            items: 'appResidentAttachment/items',
            isLoading: 'appResidentAttachment/isLoading',
            page: 'appResidentAttachment/page',
            selected: 'appResidentAttachment/selected',
            attachment: 'appResidentAttachment/selected',
        }),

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

        hasSelected()
        {
            return Object.keys(this.selected).length > 0;
        },

        hasAttachment()
        {
            return Object.keys(this.attachment).length > 0;
        }
    },

    methods:
    {
        ...mapActions({
            load: 'appResidentAttachment/load',
            loadMore: 'appResidentAttachment/loadMore',
            unset: 'appResidentAttachment/unsetItems',
        }),

        async onLoad()
        {
            await this.load(`/resident/${this.$route.params.code}/attachments`);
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
