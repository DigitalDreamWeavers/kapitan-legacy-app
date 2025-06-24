<template>
    <div class="ap-animate ap-animate-fade-in">

        <header-component />

        <div class="card card-body ap-padding ap-card-content">

            <div class="ap-text-center"
                v-if="!isLoading('index') && items.length && page.total > 10">

                <ap-pagination
                    :page="page"/>
            </div>

            <div class="ap-margin-top"
                v-if="!isLoading('index')">

                <ul class="ap-list ap-list-divider-bottom"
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

            <div class="ap-text-center"
                v-if="!isLoading('index') && items.length && page.total > 10">
                <ap-pagination
                    :page="page"/>
            </div>
        </div>

        <main-offcanvas />

    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import { Toast } from '@/utils';

import HeaderComponent from './content/header';
import ItemComponent from './content/item';
import PlaceholderComponent from './content/placeholder';

import MainOffcanvas from './components/offcanvas/main';

export default
{
    name: 'BarangaySmsCredits',

    components:
    {
        HeaderComponent,
        ItemComponent,
        PlaceholderComponent,

        MainOffcanvas,
    },

    data()
    {
        return {
            mainOffcanvas: false,
        };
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
            items: 'myBarangaySms/items',
            isLoading: 'myBarangaySms/isLoading',
            page: 'myBarangaySms/page',
            sms: 'myBarangaySms/selected',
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

        hasSms()
        {
            return Object.keys(this.sms).length > 0;
        },

        fullPath()
        {
            return this.$route.fullPath.replace(
                '/barangay/sms-credits',
                '/my-barangay/sms-credits'
            );
        },
    },

    methods:
    {
        ...mapActions({
            load: 'myBarangaySms/load',
            loadMore: 'myBarangaySms/loadMore',
            unset: 'myBarangaySms/unsetItems',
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
