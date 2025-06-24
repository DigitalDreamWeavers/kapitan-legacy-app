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
                        v-for="(item, index) in orderByItems"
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

            <div v-else>
                <placeholder-component
                    v-for="index in 5"
                    :key="index" />
            </div>

            
        </div>

        <create-modal />

        <arrange-modal />

        <update-modal v-if="hasSelected" />

        <update-photo-modal v-if="hasSelected" />

        <update-signature-modal v-if="hasSelected" />

        <delete-modal v-if="hasSelected" />


    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import { Toast } from '@/utils';

import HeaderComponent from './content/header';
import ItemComponent from './content/item';
import PlaceholderComponent from './content/placeholder';

import CreateModal from './components/modals/create';
import UpdateModal from './components/modals/update';
import UpdatePhotoModal from './components/modals/update-photo';
import UpdateSignatureModal from './components/modals/update-signature';
import ArrangeModal from './components/modals/arrange';
import DeleteModal from './components/modals/delete';

export default
{
    name: 'BarangayOfficials',

    components:
    {
        HeaderComponent,
        ItemComponent,
        PlaceholderComponent,
        CreateModal,
        UpdateModal,
        UpdatePhotoModal,
        UpdateSignatureModal,
        ArrangeModal,
        DeleteModal,
    },

    data()
    {
        return {
            createModal: false,
            updateModal: false,
            updatePhotoModal: false,
            updateSignatureModal: false,
            arrangeModal: false,
            deleteModal: false,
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
            items: 'myBarangayOfficial/items',
            isLoading: 'myBarangayOfficial/isLoading',
            page: 'myBarangayOfficial/page',
            selected: 'myBarangayOfficial/selected',
        }),

        orderByItems()
        {
            return this.items.sort((firstElement, secondElement) => {
                return firstElement.order_no - secondElement.order_no;
            });
        },

        emptyLabel()
        {
            return Object.keys(this.$route.query).length > 0
                ? 'no search result'
                : 'no officials yet';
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
    },

    methods:
    {
        ...mapActions({
            load: 'myBarangayOfficial/load',
            loadMore: 'myBarangayOfficial/loadMore',
            unset: 'myBarangayOfficial/unsetItems',
        }),

        async onLoad()
        {
            const response = await this.load(`/my-barangay/officials`);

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
