<template>
    <div>
        <ap-grid
            :gutter="'small'">
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">

                <profile-component />

            </div>
            <div class="ap-width-1-1@s ap-width-2-3@m ap-width-2-3@l">

                <div class="ap-subnav-wrapper vh-margin-top">
                    <ul class="ap-subnav ap-subnav-default ap-subnav-horizontal-scroll">
                        <li :class="{ 'ap-active': activeTab === 'details' }">
                            <a class="ap-point"
                                :class="{ 'ap-text-bold': activeTab === 'details' }"
                                @click="switchTab('details')">
                                <i class="lni lni-users ap-margin-small-right"></i> DETAILS
                            </a>
                        </li>
                        <li :class="{ 'ap-active': activeTab === 'activities' }">
                            <a class="ap-point"
                                :class="{ 'ap-text-bold': activeTab === 'activities' }"
                                @click="switchTab('activities')">
                                <i class="lni lni-users ap-margin-small-right"></i> ACTIVITIES
                            </a>
                        </li>
                    </ul>
                </div>

                <div class="card card-body ap-card-content">

                    <ul class="ap-switcher">

                        <li :class="{ 'ap-active': activeTab === 'details' }">

                            <details-component v-if="activeTab == 'details'" />

                        </li>

                        <li :class="{ 'ap-active': activeTab === 'inclusions' }">

                            <inclusions-component v-if="activeTab == 'inclusions'" />

                        </li>

                        <li :class="{ 'ap-active': activeTab === 'payments' }">

                            <payments-component v-if="activeTab == 'payments'" />

                        </li>

                        <li :class="{ 'ap-active': activeTab === 'activities' }">

                            <activities-component v-if="activeTab == 'activities'" />

                        </li>

                    </ul>
                </div>
            
            </div>

        </ap-grid>

        <update-discount-tax-modal v-if="hasInvoice" />

        <update-delivered-modal v-if="hasInvoice" />

        <update-status-unpaid-modal v-if="hasInvoice" />

        <update-status-paid-modal v-if="hasInvoice" />

        <update-status-canceled-modal v-if="hasInvoice" />

        <download-modal v-if="hasInvoice" />

    </div>
</template>

<script>
import { mapActions, mapGetters } from 'vuex';

import ProfileComponent from './content/profile';
import DetailsComponent from './content/details';
import ActivitiesComponent from './content/activities';

import UpdateDiscountTaxModal from './components/modals/update-discount-tax';
import UpdateDeliveredModal from './components/modals/update-delivered';
import UpdateStatusUnpaidModal from './components/modals/update-status-unpaid';
import UpdateStatusPaidModal from './components/modals/update-status-paid';
import UpdateStatusCanceledModal from './components/modals/update-status-canceled';
import DownloadModal from './components/modals/download';

export default
{
    name: 'ViewComponent',

    components:
    {
        ProfileComponent,
        DetailsComponent,
        ActivitiesComponent,

        UpdateDeliveredModal,
        UpdateStatusUnpaidModal,
        UpdateStatusPaidModal,
        UpdateStatusCanceledModal,
        UpdateDiscountTaxModal,
        DownloadModal
    },

    data()
    {
        return {
            activeTab: 'details',

            updateDiscountTaxModal: false,
            updateDeliveredModal: false,
            updateStatusUnpaidModal: false,
            updateStatusPaidModal: false,
            updateStatusCanceledModal: false,
            downloadModal: false,
        };
    },

    created()
    {
        window.scrollTo(0,0);

        this.load();
    },

    computed:
    {
        ...mapGetters({
            invoice: 'adminInvoice/selected',
            isLoading: 'adminInvoice/isLoading',
        }),

        hasInvoice()
        {
            return Object.keys(this.invoice).length > 0;
        },
    },
    
    methods:
    {
        ...mapActions({
            show: 'adminInvoice/show',
        }),

        async load()
        {
            await this.show(`/administration/invoice/${this.$route.params.code}`);
        },

        switchTab(tab)
        {
            this.activeTab = tab;
        },

        toggleModal(name, bool)
        {
            this[`${name}Modal`] = bool;
        },
    },
};
</script>
