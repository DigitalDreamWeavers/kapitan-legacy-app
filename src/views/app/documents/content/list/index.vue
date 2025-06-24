<template>
    <div class="ap-animate ap-animate-fade-in">

        <action-component />

        <div class="card card-body ap-padding ap-card-content">

            <header-component />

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

        <date-modal />

        <report-modal />

        <delete-modal v-if="hasDocument" />

        <download-modal v-if="hasDocument" />

        <filter-templates-modal />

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

import DownloadModal from './components/modals/download';
import DeleteModal from './components/modals/delete';
import DateModal from './components/modals/date';
import ReportModal from './components/modals/report';
import FilterTemplatesModal from './components/modals/filter-templates';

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
        DownloadModal,
        DateModal,
        ReportModal,
        FilterTemplatesModal,

        MainOffcanvas,
    },

    data()
    {
        return {
            deleteModal: false,
            downloadModal: false,
            sortDateModal: false,
            reportModal: false,
            filterTemplatesModal: false,

            mainOffcanvas: false,
        };
    },

    created()
    {
        this.loadList();
    },

    computed:
    {
        ...mapGetters({
            items: 'appDocument/items',
            isLoading: 'appDocument/isLoading',
            page: 'appDocument/page',
            document: 'appDocument/selected',
        }),

        emptyLabel()
        {
            return Object.keys(this.$route.query).length > 0
                ? 'no search result'
                : 'no records yet';
        },

        hasDocument()
        {
            return Object.keys(this.document).length > 0;
        },
    },

    methods:
    {
        ...mapActions({
            load: 'appDocument/load',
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
