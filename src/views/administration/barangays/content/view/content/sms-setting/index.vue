<template>
    <div class="ap-animate ap-animate-fade-in">
        
        <div class="ap-padding-small">

            <form class="ap-form-stacked"
                @submit.prevent="submit()">
                <fieldset class="ap-fieldset">

                    <ap-grid :gutter="'small'">
                        <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                            <p class="ap-text-bold ap-text-primary">
                                KAPITAN PH
                            </p>

                            <div>
                                <small class="ap-text-bold ap-margin-remove">
                                    SMS SERVICE STATUS
                                </small>
                            </div>
                            

                            <div class="ap-inline ap-margin-small-top"
                                v-if="!isLoading('smsSetting')">
                                <label for="status-on">
                                    <input class="ap-checkbox" id="status-on" type="radio"
                                        :value="1"
                                        v-model="form.sms_status">
                                    <span class="ap-margin-xsmall-left">
                                        ON
                                    </span>
                                </label>
                            </div>
                            <div class="ap-inline ap-margin-small-top ap-margin-left"
                                v-if="!isLoading('smsSetting')">
                                <label for="status-off">
                                    <input class="ap-checkbox" id="status-off" type="radio"
                                        :value="0"
                                        v-model="form.sms_status">
                                    <span class="ap-margin-xsmall-left">
                                        OFF
                                    </span>
                                </label>
                            </div>

                            <ap-placeholder
                                v-if="isLoading('smsSetting')"
                                :size="'medium'" />

                            <small class="ap-text-bold ap-text-danger"
                                v-if="hasError('sms_status')">
                                    {{errors.sms_status[0]}}
                            </small>
                            
                            <ap-input
                                v-if="!isLoading('smsSetting')"
                                type="text"
                                :required="true"
                                :readonly="submitLoading"
                                :label="'* API URL'"
                                v-model="form.branding_api_url"
                                :error="hasError('branding_api_url') ? errors.branding_api_url[0] : ''"/>
                            <div v-else>
                                <label class="ap-form-label ap-text-bold">
                                    * API URL
                                </label>
                                <ap-placeholder
                                    :size="'medium'" />
                            </div>
                            
                            <ap-input
                                v-if="!isLoading('smsSetting')"
                                type="text"
                                :required="true"
                                :readonly="submitLoading"
                                :label="'* API Code'"
                                v-model="form.branding_api_code"
                                :error="hasError('branding_api_code') ? errors.branding_api_code[0] : ''"/>
                            <div v-else>
                                <label class="ap-form-label ap-text-bold">
                                    * API Code
                                </label>
                                <ap-placeholder
                                    :size="'medium'" />
                            </div>

                            <p class="ap-text-bold ap-text-primary">
                                MESSAGE HEADER AND FOOTER
                            </p>

                            <ap-input
                                v-if="!isLoading('smsSetting')"
                                type="text"
                                :required="true"
                                :readonly="submitLoading"
                                :label="'* Header'"
                                v-model="form.header_name"
                                :error="hasError('header_name') ? errors.header_name[0] : ''"/>
                            <div v-else>
                                <label class="ap-form-label ap-text-bold">
                                    * SMS Header
                                </label>
                                <ap-placeholder
                                    :size="'medium'" />
                            </div>

                            <div class="ap-margin-top">
                                <label class="ap-text-bold ap-form-label">
                                    Footer
                                </label>

                                <textarea
                                    v-if="!isLoading('smsSetting')"
                                    class="ap-textarea ap-textarea-message"
                                    cols="30"
                                    rows="5"
                                    :readonly="submitLoading"
                                    :placeholder="'ex. JUAN DELA CRUZ (BARANGAY CHAIRMAN)'"
                                    v-model="form.footer_name">
                                </textarea>
                                <ap-placeholder
                                    v-else
                                    :size="'medium'" />

                                <small class="ap-text-bold ap-text-danger"
                                    v-if="hasError('footer_name')">
                                        {{errors.footer_name[0]}}
                                </small>
                            </div>
                        </div>
                        <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                            <p class="ap-text-bold ap-text-primary">
                                KABATAAN PH
                            </p>

                            <div>
                                <small class="ap-text-bold ap-margin-remove">
                                    SMS SERVICE STATUS
                                </small>
                            </div>
                            

                            <div class="ap-inline ap-margin-small-top"
                                v-if="!isLoading('smsSetting')">
                                <label for="kabataan-status-on">
                                    <input class="ap-checkbox" id="kabataan-status-on" type="radio"
                                        :value="1"
                                        v-model="form.kabataan_sms_status">
                                    <span class="ap-margin-xsmall-left">
                                        ON
                                    </span>
                                </label>
                            </div>
                            <div class="ap-inline ap-margin-small-top ap-margin-left"
                                v-if="!isLoading('smsSetting')">
                                <label for="kabataan-status-off">
                                    <input class="ap-checkbox" id="kabataan-status-off" type="radio"
                                        :value="0"
                                        v-model="form.kabataan_sms_status">
                                    <span class="ap-margin-xsmall-left">
                                        OFF
                                    </span>
                                </label>
                            </div>

                            <ap-placeholder
                                v-if="isLoading('smsSetting')"
                                :size="'medium'" />

                            <small class="ap-text-bold ap-text-danger"
                                v-if="hasError('sms_status')">
                                    {{errors.kabataan_sms_status[0]}}
                            </small>
                            
                            <ap-input
                                v-if="!isLoading('smsSetting')"
                                type="text"
                                :required="true"
                                :readonly="submitLoading"
                                :label="'* API URL'"
                                v-model="form.kabataan_api_url"
                                :error="hasError('kabataan_api_url') ? errors.kabataan_api_url[0] : ''"/>
                            <div v-else>
                                <label class="ap-form-label ap-text-bold">
                                    * API URL
                                </label>
                                <ap-placeholder
                                    :size="'medium'" />
                            </div>
                            
                            <ap-input
                                v-if="!isLoading('smsSetting')"
                                type="text"
                                :required="true"
                                :readonly="submitLoading"
                                :label="'* API Code'"
                                v-model="form.kabataan_api_code"
                                :error="hasError('kabataan_api_code') ? errors.kabataan_api_code[0] : ''"/>
                            <div v-else>
                                <label class="ap-form-label ap-text-bold">
                                    * API Code
                                </label>
                                <ap-placeholder
                                    :size="'medium'" />
                            </div>

                            <p class="ap-text-bold ap-text-primary">
                                MESSAGE HEADER AND FOOTER
                            </p>

                            <ap-input
                                v-if="!isLoading('smsSetting')"
                                type="text"
                                :required="true"
                                :readonly="submitLoading"
                                :label="'* Header'"
                                v-model="form.kabataan_header_name"
                                :error="hasError('kabataan_header_name') ? errors.kabataan_header_name[0] : ''"/>
                            <div v-else>
                                <label class="ap-form-label ap-text-bold">
                                    * SMS Header
                                </label>
                                <ap-placeholder
                                    :size="'medium'" />
                            </div>

                            <div class="ap-margin-top">
                                <label class="ap-text-bold ap-form-label">
                                    Footer
                                </label>

                                <textarea
                                    v-if="!isLoading('smsSetting')"
                                    class="ap-textarea ap-textarea-message"
                                    cols="30"
                                    rows="5"
                                    :readonly="submitLoading"
                                    :placeholder="'ex. JUAN DELA CRUZ (SANGGUNIANG KABATAAN)'"
                                    v-model="form.kabataan_footer_name">
                                </textarea>
                                <ap-placeholder
                                    v-else
                                    :size="'medium'" />

                                <small class="ap-text-bold ap-text-danger"
                                    v-if="hasError('kabataan_footer_name')">
                                        {{errors.kabataan_footer_name[0]}}
                                </small>
                            </div>
                        </div>
                    </ap-grid>

                    <hr>

                    <ap-grid :gutter="'small'"
                        class="ap-margin-medium-top">
                        <div class="ap-width-1-1@s ap-width-1-4@m ap-width-1-4@l">
                            <div>
                                <small class="ap-text-bold ap-margin-remove">
                                    OTP STATUS
                                </small>
                            </div>
                            

                            <div class="ap-inline ap-margin-small-top"
                                v-if="!isLoading('smsSetting')">
                                <label for="otp-status-on">
                                    <input class="ap-checkbox" id="otp-status-on" type="radio"
                                        :value="1"
                                        v-model="form.otp_status">
                                    <span class="ap-margin-xsmall-left">
                                        ON
                                    </span>
                                </label>
                            </div>
                            <div class="ap-inline ap-margin-small-top ap-margin-left"
                                v-if="!isLoading('smsSetting')">
                                <label for="otp-status-off">
                                    <input class="ap-checkbox" id="otp-status-off" type="radio"
                                        :value="0"
                                        v-model="form.otp_status">
                                    <span class="ap-margin-xsmall-left">
                                        OFF
                                    </span>
                                </label>
                            </div>

                            <ap-placeholder
                                v-if="isLoading('smsSetting')"
                                :size="'medium'" />

                            <small class="ap-text-bold ap-text-danger"
                                v-if="hasError('otp_status')">
                                    {{errors.otp_status[0]}}
                            </small>
                        </div>
                        <div class="ap-width-1-1@s ap-width-1-4@m ap-width-1-4@l">
                            <div>
                                <small class="ap-text-bold ap-margin-remove">
                                    RESIDENT REG. STATUS
                                </small>
                            </div>
                            

                            <div class="ap-inline ap-margin-small-top"
                                v-if="!isLoading('smsSetting')">
                                <label for="resident-status-on">
                                    <input class="ap-checkbox" id="resident-status-on" type="radio"
                                        :value="1"
                                        v-model="form.resident_registration_status">
                                    <span class="ap-margin-xsmall-left">
                                        ON
                                    </span>
                                </label>
                            </div>
                            <div class="ap-inline ap-margin-small-top ap-margin-left"
                                v-if="!isLoading('smsSetting')">
                                <label for="resident-status-off">
                                    <input class="ap-checkbox" id="resident-status-off" type="radio"
                                        :value="0"
                                        v-model="form.resident_registration_status">
                                    <span class="ap-margin-xsmall-left">
                                        OFF
                                    </span>
                                </label>
                            </div>

                            <ap-placeholder
                                v-if="isLoading('smsSetting')"
                                :size="'medium'" />

                            <small class="ap-text-bold ap-text-danger"
                                v-if="hasError('resident_registration_status')">
                                    {{errors.resident_registration_status[0]}}
                            </small>
                        </div>
                        <div class="ap-width-1-1@s ap-width-1-4@m ap-width-1-4@l">
                            <div>
                                <small class="ap-text-bold ap-margin-remove">
                                    ESTABLISHMENT REG. STATUS
                                </small>
                            </div>
                            

                            <div class="ap-inline ap-margin-small-top"
                                v-if="!isLoading('smsSetting')">
                                <label for="establishment-status-on">
                                    <input class="ap-checkbox" id="establishment-status-on" type="radio"
                                        :value="1"
                                        v-model="form.establishment_registration_status">
                                    <span class="ap-margin-xsmall-left">
                                        ON
                                    </span>
                                </label>
                            </div>
                            <div class="ap-inline ap-margin-small-top ap-margin-left"
                                v-if="!isLoading('smsSetting')">
                                <label for="establishment-status-off">
                                    <input class="ap-checkbox" id="establishment-status-off" type="radio"
                                        :value="0"
                                        v-model="form.establishment_registration_status">
                                    <span class="ap-margin-xsmall-left">
                                        OFF
                                    </span>
                                </label>
                            </div>

                            <ap-placeholder
                                v-if="isLoading('smsSetting')"
                                :size="'medium'" />

                            <small class="ap-text-bold ap-text-danger"
                                v-if="hasError('establishment_registration_status')">
                                    {{errors.establishment_registration_status[0]}}
                            </small>
                        </div>
                        <div class="ap-width-1-1@s ap-width-1-4@m ap-width-1-4@l">
                            <div>
                                <small class="ap-text-bold ap-margin-remove">
                                    LOT/BUILDING REG. STATUS
                                </small>
                            </div>
                            

                            <div class="ap-inline ap-margin-small-top"
                                v-if="!isLoading('smsSetting')">
                                <label for="building-status-on">
                                    <input class="ap-checkbox" id="building-status-on" type="radio"
                                        :value="1"
                                        v-model="form.building_registration_status">
                                    <span class="ap-margin-xsmall-left">
                                        ON
                                    </span>
                                </label>
                            </div>
                            <div class="ap-inline ap-margin-small-top ap-margin-left"
                                v-if="!isLoading('smsSetting')">
                                <label for="building-status-off">
                                    <input class="ap-checkbox" id="building-status-off" type="radio"
                                        :value="0"
                                        v-model="form.building_registration_status">
                                    <span class="ap-margin-xsmall-left">
                                        OFF
                                    </span>
                                </label>
                            </div>

                            <ap-placeholder
                                v-if="isLoading('smsSetting')"
                                :size="'medium'" />

                            <small class="ap-text-bold ap-text-danger"
                                v-if="hasError('building_registration_status')">
                                    {{errors.building_registration_status[0]}}
                            </small>
                        </div>
                    </ap-grid>

                    <p class="ap-text-bold ap-text-primary ap-margin-medium-top">
                        CREDIT PRICING
                    </p>

                    <ap-grid :gutter="'small'">
                        <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                            <ap-input
                                v-if="!isLoading('smsSetting')"
                                type="text"
                                :required="true"
                                :readonly="submitLoading"
                                :label="'* Credit / Branding SMS'"
                                v-model="form.credit_per_branding_sms"
                                :error="hasError('credit_per_branding_sms') ? errors.credit_per_branding_sms[0] : ''"/>
                            <div v-else>
                                <label class="ap-form-label ap-text-bold">
                                    * Credit / Branding SMS
                                </label>
                                <ap-placeholder
                                    :size="'medium'" />
                            </div>
                        </div>
                        <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                            <ap-input
                                v-if="!isLoading('smsSetting')"
                                type="text"
                                :required="true"
                                :readonly="submitLoading"
                                :label="'* Credit / Regular SMS'"
                                v-model="form.credit_per_regular_sms"
                                :error="hasError('credit_per_regular_sms') ? errors.credit_per_regular_sms[0] : ''"/>
                            <div v-else>
                                <label class="ap-form-label ap-text-bold">
                                    * Credit / Regular SMS
                                </label>
                                <ap-placeholder
                                    :size="'medium'" />
                            </div>
                        </div>
                    </ap-grid>

                    <ap-grid :gutter="'small'">
                        <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                            <ap-input
                                v-if="!isLoading('smsSetting')"
                                type="text"
                                :required="true"
                                :readonly="submitLoading"
                                :label="'* Max Char / SMS'"
                                v-model="form.max_char_per_sms"
                                :error="hasError('max_char_per_sms') ? errors.max_char_per_sms[0] : ''"/>
                            <div v-else>
                                <label class="ap-form-label ap-text-bold">
                                    * Max Char / SMS
                                </label>
                                <ap-placeholder
                                    :size="'medium'" />
                            </div>
                        </div>
                        <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                            <ap-input
                                v-if="!isLoading('smsSetting')"
                                type="text"
                                :required="true"
                                :readonly="submitLoading"
                                :label="'* Max Allowable Credit'"
                                v-model="form.credit_threshold"
                                :error="hasError('credit_threshold') ? errors.credit_threshold[0] : ''"/>
                            <div v-else>
                                <label class="ap-form-label ap-text-bold">
                                    * Max Allowable Credit
                                </label>
                                <ap-placeholder
                                    :size="'medium'" />
                            </div>
                        </div>
                    </ap-grid>

                </fieldset>

                <div class="ap-margin ap-text-right"
                    v-if="!isLoading('smsSetting')">

                    <ap-button
                        type="submit"
                        :color="'primary'"
                        :rounded="true"
                        :loading="submitLoading">
                        Submit
                    </ap-button>
                </div>

            </form>

        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import Http from '@/services';

import { Form, Toast } from '@/utils';

export default
{
    data()
    {
        return {
            errors: {},

            submitLoading: false,

            form:
            {
                sms_status: 0,
                otp_status: 0,
                resident_registration_status: 0,
                establishment_registration_status: 0,
                building_registration_status: 0,
                header_name: '',
                footer_name: '',
                branding_api_url: '',
                branding_api_code: '',
                max_char_per_sms: 0,
                credit_per_branding_sms: 0.00,
                credit_per_regular_sms: 0.00,
                credit_threshold: 0.00,
                kabataan_sms_status: 0,
                kabataan_api_url: '',
                kabataan_api_code: '',
                kabataan_header_name: '',
                kabataan_footer_name: '',
            }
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
            smsSetting: 'adminBarangay/smsSetting',
            isLoading: 'adminBarangay/isLoading',
        }),

        hassmsSetting()
        {
            return Object.keys(this.smsSetting).length > 0;
        }
    },

    methods:
    {
        ...mapActions({
            loadSetting: 'adminBarangay/loadSetting',
            updateSetting: 'adminBarangay/updateSetting',
        }),

        async submit()
        {
            this.submitLoading = true;

            const response = await Http.put(
                `/administration/barangay/${this.$route.params.code}/sms/setting`,
                this.form
            );

            this.submitLoading = false;

            if (response.status == 200)
            {
                this.updateSetting({
                    state: 'smsSetting',
                    data: response.data
                });

                Toast.success({
                    message: 'Setting has been updated.',
                });
            }
            else if (response.status === 422)
            {
                this.errors = response.data.errors;

                Toast.error({
                    message: 'Kindly double check your form.',
                });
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

        async load()
        {
            const response = await this.loadSetting({
                action: 'smsSetting',
                url: `/administration/barangay/${this.$route.params.code}/sms/setting`
            });

            if (response.status == 200)
            {
                this.form.header_name = response.data.header_name;
                this.form.footer_name = response.data.footer_name;
                this.form.sms_status = response.data.sms_status;
                this.form.otp_status = response.data.otp_status;
                this.form.resident_registration_status = response.data.resident_registration_status;
                this.form.establishment_registration_status = response.data.establishment_registration_status;
                this.form.building_registration_status = response.data.building_registration_status;
                this.form.branding_api_url = response.data.branding_api_url;
                this.form.branding_api_code = response.data.branding_api_code;
                this.form.max_char_per_sms = response.data.max_char_per_sms;
                this.form.credit_per_branding_sms = response.data.credit_per_branding_sms;
                this.form.credit_per_regular_sms = response.data.credit_per_regular_sms;
                this.form.credit_threshold = response.data.credit_threshold;
                this.form.kabataan_sms_status = response.data.kabataan_sms_status,
                this.form.kabataan_api_url = response.data.kabataan_api_url;
                this.form.kabataan_api_code = response.data.kabataan_api_code;
                this.form.kabataan_header_name = response.data.kabataan_header_name;
                this.form.kabataan_footer_name = response.data.kabataan_footer_name;
            }
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },
    },
}
</script>