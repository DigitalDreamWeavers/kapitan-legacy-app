<template>
    <div class="ap-animate ap-animate-fade-in">
        
        <ap-grid :gutter="'small'">

            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">

                <header-component />

                <sms-component />

                <server-component v-show="isKapitan" />

            </div>
            <div class="ap-width-1-1@s ap-width-2-3@m ap-width-2-3@l">

                <billings-component />

                <h5>
                    CONSTITUENTS
                </h5>

                <hr>
                
                <summary-constituents-component />

                <div class="ap-margin-top"
                    v-show="isKapitan">
                    <h5>
                        GENERATED DOCUMENTS
                    </h5>

                    <hr>

                    <summary-documents-component />
                </div>
                

            </div>
        </ap-grid>

        <update-modal v-if="hasProfile" />

        <update-barangay-logo-modal v-if="hasProfile" />

        <update-city-logo-modal v-if="hasProfile" />

        <update-kabataan-logo-modal v-if="hasProfile" />

    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import HeaderComponent from './content/header';
import ServerComponent from './content/server';
import BillingsComponent from './content/billings';
import SmsComponent from './content/sms';

import SummaryConstituentsComponent from './content/summary/constituents';
import SummaryDocumentsComponent from './content/summary/documents';

import UpdateModal from './components/modals/update';
import UpdateCityLogoModal from './components/modals/update-city-logo';
import UpdateBarangayLogoModal from './components/modals/update-barangay-logo';
import UpdateKabataanLogoModal from './components/modals/update-kabataan-logo';

export default
{
    name: 'MyBarangayDashboard',

    components:
    {
        HeaderComponent,
        ServerComponent,
        BillingsComponent,
        SmsComponent,

        SummaryConstituentsComponent,
        SummaryDocumentsComponent,

        UpdateModal,
        UpdateCityLogoModal,
        UpdateBarangayLogoModal,
        UpdateKabataanLogoModal,
    },

    data()
    {
        return {
            updateModal: false,
            updateCityLogoModal: false,
            updateBarangayLogoModal: false,
            updateKabataanLogoModal: false,
        };
    },

    created()
    {
        this.load();
    },

    computed:
    {
        ...mapGetters({
            profile: 'myBarangay/selected',
            isLoading: 'myBarangay/isLoading',
        }),

        hasProfile()
        {
            return Object.keys(this.profile).length > 0;
        },

        isKapitan()
        {
            return process.env.APP_DOMAIN_REGISTRATION == 1;
        },
    },
    
    methods:
    {
        ...mapActions({
            loadProfile: 'myBarangay/show',
        }),

        async load()
        {
            await this.loadProfile(`/my-barangay`);
        },

        toggleModal(name, bool)
        {
            this[`${name}Modal`] = bool;
        },
    },
};
</script>
