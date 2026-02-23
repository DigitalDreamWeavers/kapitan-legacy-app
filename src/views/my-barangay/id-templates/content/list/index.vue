<template>
    <div class="ap-animate ap-animate-fade-in">

        <header-component />

        <div class="card card-body ap-padding ap-card-content">

            <div class="ap-text-center ap-margin-top"
                v-if="items.length && page.total > 10">

                <ap-pagination
                    :page="page"/>
            </div>

            <div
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
        </div>

        <delete-modal v-if="hasTemplate" />


    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import { Toast } from '@/utils';

import HeaderComponent from './content/header';
import ItemComponent from './content/item';
import PlaceholderComponent from './content/placeholder';

import DeleteModal from './components/modals/delete';

export default
{
    name: 'ListComponent',

    components:
    {
        HeaderComponent,
        ItemComponent,
        PlaceholderComponent,

        DeleteModal,
    },

    data()
    {
        return {
            deleteModal: false,
        };
    },

    created()
    {
        window.scrollTo(0,0);
        
        this.onLoad();

        this.onLoadProfile();
    },

    destroyed()
    {
        this.unset();
    },
    
    computed:
    {
        ...mapGetters({
            items: 'myBarangayTemplate/items',
            isLoading: 'myBarangayTemplate/isLoading',
            page: 'myBarangayTemplate/page',
            template: 'myBarangayTemplate/selected',
        }),

        emptyLabel()
        {
            return Object.keys(this.$route.query).length > 0
                ? 'no search result'
                : 'no records yet';
        },

        nextPage()
        {
            return this.page.nextPage
                ? this.page.nextPage.replace(
                    `${process.env.APP_API_URL}/${process.env.APP_API_VERSION}`,
                    '')
                : null;
        },

        hasTemplate()
        {
            return Object.keys(this.template).length > 0;
        },
    },

    methods:
    {
        ...mapActions({
            load: 'myBarangayTemplate/load',
            loadMore: 'myBarangayTemplate/loadMore',
            unset: 'myBarangayTemplate/unsetItems',
            show: 'myBarangay/show',
        }),

        async onLoad()
        {
            const response = await this.load(`/my-barangay/id-templates`);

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

        async onLoadProfile()
        {
            await this.show(`/my-barangay`);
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
