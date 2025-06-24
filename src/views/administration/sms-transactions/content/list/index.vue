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

        <pending-status-modal v-if="hasSmsCredit" />

        <approve-status-modal v-if="hasSmsCredit" />

        <cancel-status-modal v-if="hasSmsCredit" />

        <send-modal v-if="hasSmsCredit" />

        <update-transaction-modal v-if="hasSmsTransaction" />

        <main-offcanvas />

    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import { Toast } from '@/utils';

import HeaderComponent from './content/header';
import ItemComponent from './content/item';
import PlaceholderComponent from './content/placeholder';

import PendingStatusModal from './components/modals/pending-status';
import ApproveStatusModal from './components/modals/approve-status';
import CancelStatusModal from './components/modals/cancel-status';
import SendModal from './components/modals/send';
import UpdateTransactionModal from './components/modals/update-transaction';

import MainOffcanvas from './components/offcanvas/main';

export default
{
    name: 'BarangaySmsTransactions',

    components:
    {
        HeaderComponent,
        ItemComponent,
        PlaceholderComponent,

        PendingStatusModal,
        ApproveStatusModal,
        CancelStatusModal,
        SendModal,
        UpdateTransactionModal,

        MainOffcanvas,
    },

    data()
    {
        return {
            pendingStatusModal: false,
            approveStatusModal: false,
            cancelStatusModal: false,
            sendModal: false,
            updateTransactionModal: false,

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
            items: 'adminSmsTransaction/items',
            isLoading: 'adminSmsTransaction/isLoading',
            page: 'adminSmsTransaction/page',
            smsCredit: 'adminSmsTransaction/selected',
            smsTransaction: 'adminSmsTransaction/selected',
        }),

        emptyLabel()
        {
            return Object.keys(this.$route.query).length > 0
                ? 'no search result'
                : 'no record yet';
        },

        hasSmsCredit()
        {
            return Object.keys(this.smsCredit).length > 0;
        },

        hasSmsTransaction()
        {
            return Object.keys(this.smsTransaction).length > 0;
        },
    },

    methods:
    {
        ...mapActions({
            load: 'adminSmsTransaction/load',
            loadMore: 'adminSmsTransaction/loadMore',
            unset: 'adminSmsTransaction/unsetItems',
        }),

        async onLoad()
        {
            window.scrollTo(0,0);

            await this.load(this.$route.fullPath);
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
