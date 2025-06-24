<template>
    <div>

        <ap-grid
            :gutter="'small'">
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">

                <profile-component />

                <billings-component />

                <sms-component />

                <!-- <kabataan-sms-component /> -->

                <server-component />

            </div>
            <div class="ap-width-1-1@s ap-width-2-3@m ap-width-2-3@l">

                <summary-component />

                <div class="ap-subnav-wrapper vh-margin-top">
                    <ul class="ap-subnav ap-subnav-default ap-subnav-horizontal-scroll">
                        <li :class="{ 'ap-active': activeTab === 'officials' }">
                            <a class="ap-point"
                                :class="{ 'ap-text-bold': activeTab === 'officials' }"
                                @click="switchTab('officials')">
                                <i class="lni lni-users ap-margin-small-right"></i> BRGY OFFICIALS
                            </a>
                        </li>
                        <li :class="{ 'ap-active': activeTab === 'accounts' }">
                            <a class="ap-point"
                                :class="{ 'ap-text-bold': activeTab === 'accounts' }"
                                @click="switchTab('accounts')">
                                <i class="lni lni-users ap-margin-small-right"></i> ACCOUNTS
                            </a>
                        </li>
                        <li :class="{ 'ap-active': activeTab === 'settings' }">
                            <a class="ap-point"
                                :class="{ 'ap-text-bold': activeTab === 'settings' }"
                                @click="switchTab('settings')">
                                <i class="lni lni-users ap-margin-small-right"></i> SETTINGS
                            </a>
                        </li>
                    </ul>
                </div>

                <div class="card card-body ap-padding">

                    <ul class="ap-switcher">
                        <li :class="{ 'ap-active': activeTab === 'officials' }">

                            <officials-component v-if="activeTab == 'officials'" />

                        </li>
                        <li :class="{ 'ap-active': activeTab === 'accounts' }">

                            <accounts-component v-if="activeTab == 'accounts'" />

                        </li>
                        <li :class="{ 'ap-active': activeTab === 'activities' }">

                            <activities-component v-if="activeTab == 'activities'" />

                        </li>

                        <li :class="{ 'ap-active': activeTab === 'settings' }">

                            <settings-component v-if="activeTab == 'settings'" />

                        </li>

                    </ul>
                </div>


            </div>

        </ap-grid>

        <update-barangay-logo-modal v-if="hasBarangay" />

        <update-city-logo-modal v-if="hasBarangay" />

        <update-kabataan-logo-modal v-if="hasBarangay" />

        <delete-modal v-if="hasBarangay" />

        <update-capacity-modal v-if="hasBarangay" />

        <update-status-modal v-if="hasBarangay" />

    </div>
</template>

<script>
import { mapActions, mapGetters } from 'vuex';

import ProfileComponent from './content/profile';
import SummaryComponent from './content/overview/summary';
import BillingsComponent from './content/overview/billings';
import SmsComponent from './content/overview/sms';
// import KabataanSmsComponent from './content/overview/kabataan-sms';
import ServerComponent from './content/server';
import OfficialsComponent from './content/officials';
import AccountsComponent from './content/accounts';
import SettingsComponent from './content/settings';
import ActivitiesComponent from './content/activities';

import UpdateBarangayLogoModal from './components/modals/update-barangay-logo';
import UpdateCityLogoModal from './components/modals/update-city-logo';
import UpdateKabataanLogoModal from './components/modals/update-kabataan-logo';
import DeleteModal from './components/modals/delete';
import UpdateCapacityModal from './components/modals/update-capacity';
import UpdateStatusModal from './components/modals/update-status';

export default
{
    name: 'ViewComponent',

    components:
    {
        ProfileComponent,
        SummaryComponent,
        BillingsComponent,
        SmsComponent,
        // KabataanSmsComponent,
        ServerComponent,
        OfficialsComponent,
        AccountsComponent,
        SettingsComponent,
        ActivitiesComponent,

        UpdateCityLogoModal,
        UpdateBarangayLogoModal,
        UpdateKabataanLogoModal,
        DeleteModal,
        UpdateCapacityModal,
        UpdateStatusModal,
    },

    data()
    {
        return {
            activeTab: 'officials',

            updateBarangayLogoModal: false,
            updateCityLogoModal: false,
            updateKabataanLogoModal: false,
            deleteModal: false,
            updateCapacityModal: false,
            updateStatusModal: false,
        };
    },

    created()
    {
        this.load();
    },

    computed:
    {
        ...mapGetters({
            barangay: 'adminBarangay/selected',
            isLoading: 'adminBarangay/isLoading',
        }),

        hasBarangay()
        {
            return Object.keys(this.barangay).length > 0;
        },
    },
    
    methods:
    {
        ...mapActions({
            show: 'adminBarangay/show',
        }),

        async load()
        {
            await this.show(`/administration/barangay/${this.$route.params.code}`);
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
