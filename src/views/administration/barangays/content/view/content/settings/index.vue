<template>
    <div class="ap-animate ap-animate-fade-in">

        <div class="accordion" id="form-accordion">

            <div class="accordion-item">
                <h2 class="accordion-header" id="form-primary-case-setting">
                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse-form-primary-case-setting" aria-expanded="false" aria-controls="collapse-form-primary-case-setting">

                        <span>
                            <i class="lni lni-empty-file ap-margin-right"></i> LUPON SETTING
                        </span>

                    </button>
                </h2>
                <div id="collapse-form-primary-case-setting" class="accordion-collapse collapse" aria-labelledby="form-primary-case-setting" data-bs-parent="#form-accordion" style="">
                    <div class="accordion-body">

                        <case-setting-component />

                    </div>
                </div>
            </div>

            <div class="accordion-item">
                <h2 class="accordion-header" id="form-primary-invoice-setting">
                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse-form-primary-invoice-setting" aria-expanded="false" aria-controls="collapse-form-primary-invoice-setting">

                        <span>
                            <i class="lni lni-empty-file ap-margin-right"></i> BILLING SETTING
                        </span>

                    </button>
                </h2>
                <div id="collapse-form-primary-invoice-setting" class="accordion-collapse collapse" aria-labelledby="form-primary-invoice-setting" data-bs-parent="#form-accordion" style="">
                    <div class="accordion-body">

                        <invoice-setting-component />

                    </div>
                </div>
            </div>

            <div class="accordion-item">
                <h2 class="accordion-header" id="form-primary-sms-setting">
                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse-form-primary-sms-setting" aria-expanded="false" aria-controls="collapse-form-primary-sms-setting">

                        <span>
                            <i class="lni lni-empty-file ap-margin-right"></i> SMS SETTING
                        </span>

                    </button>
                </h2>
                <div id="collapse-form-primary-sms-setting" class="accordion-collapse collapse" aria-labelledby="form-primary-sms-setting" data-bs-parent="#form-accordion" style="">
                    <div class="accordion-body">

                        <sms-setting-component />

                    </div>
                </div>
            </div>

            <div class="accordion-item">
                <h2 class="accordion-header" id="form-primary-data-setting">
                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse-form-primary-data-setting" aria-expanded="false" aria-controls="collapse-form-primary-data-setting">

                        <span>
                            <i class="lni lni-empty-file ap-margin-right"></i> DATA SETTING
                        </span>

                    </button>
                </h2>
                <div id="collapse-form-primary-data-setting" class="accordion-collapse collapse" aria-labelledby="form-primary-data-setting" data-bs-parent="#form-accordion" style="">
                    <div class="accordion-body">

                        <data-setting-component />

                    </div>
                </div>
            </div>

        </div>
    </div>
</template>

<script>
import { mapGetters } from 'vuex';

import CaseSettingComponent from '../case-setting';
import InvoiceSettingComponent from '../invoice-setting';
import SmsSettingComponent from '../sms-setting';
import DataSettingComponent from '../data-setting';

export default
{
    components:
    {
        CaseSettingComponent,
        InvoiceSettingComponent,
        SmsSettingComponent,
        DataSettingComponent,
    },

    computed:
    {
        ...mapGetters({
            barangay: 'adminBarangay/selected',
            caseSetting: 'adminBarangay/caseSetting',
            invoiceSetting: 'adminBarangay/invoiceSetting',
            smsSetting: 'adminBarangay/smsSetting',
            loginSetting: 'adminBarangay/loginSetting',
            dataSetting: 'adminBarangay/dataSetting',
            isLoading: 'adminBarangay/isLoading',
        }),

        hasCaseSetting()
        {
            return Object.keys(this.caseSetting).length > 0;
        },

        hasInvoiceSetting()
        {
            return Object.keys(this.invoiceSetting).length > 0;
        },

        hasSmsSetting()
        {
            return Object.keys(this.smsSetting).length > 0;
        },

        hasLoginSetting()
        {
            return Object.keys(this.loginSetting).length > 0;
        },

        hasDataSetting()
        {
            return Object.keys(this.dataSetting).length > 0;
        },
    },
};
</script>