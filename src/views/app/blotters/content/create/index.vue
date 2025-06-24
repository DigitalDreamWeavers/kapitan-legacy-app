<template>
    <div class="ap-margin-auto ap-width-xxlarge ap-margin-top">
        <div class="card card-body ap-padding border-top border-primary border-0 border-4">
            <div>
                <label >Fill-out the form appropriately.</label>
            </div>
            
            <form class="ap-form-stacked ap-margin-top"
                @submit.prevent="submit()">
                <fieldset class="ap-fieldset">

                    <barangay-component />

                    <div class="ap-card ap-card-body ap-card-small ap-card-default">
                        <div class="ap-text-center">
                            <p class="ap-text-bold ap-text-underline ap-text-center">
                                BLOTTER NO.
                            </p>
                            <h4 class="ap-text-bold"
                                v-if="hasBarangay">
                                {{blotterNo}}
                            </h4>
                            <p class="ap-text-italic"
                                v-else>
                                No selected barangay yet
                            </p>
                        </div>

                        <div class="ap-margin-top">

                            <ap-input
                                type="date"
                                :required="true"
                                :readonly="isLoading('store')"
                                :label="'* Filing Date'"
                                v-model="form.blotter_date"
                                :error="hasError('blotter_date') ? errors.blotter_date[0] : ''"/>

                        </div>
                        
                        <ap-grid
                            class="ap-margin-medium-top">

                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <p class="ap-text-bold ap-text-underline ap-text-center">
                                    COMPLAINANT
                                </p>

                                <ap-grid :gutter="'small'"
                                    class="ap-margin-medium-top">
                                    <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                        <label for="complainant-type-individual">
                                            <input class="ap-checkbox" id="complainant-type-individual" type="radio"
                                                :value="1"
                                                v-model="form.complainant_type">
                                            <span class="ap-margin-small-left">
                                                INDIVIDUAL
                                            </span>
                                        </label>
                                    </div>
                                    <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                        <label for="complainant-type-group">
                                            <input class="ap-checkbox" id="complainant-type-group" type="radio"
                                                :value="2"
                                                v-model="form.complainant_type">
                                            <span class="ap-margin-small-left">
                                                GROUP
                                            </span>
                                        </label>
                                    </div>
                                </ap-grid>

                                <div class="ap-margin-top"
                                    v-show="form.complainant_type == 1">
                                    <ap-input
                                        type="text"
                                        :required="form.complainant_type == 1"
                                        :readonly="isLoading('store')"
                                        :label="'* First Name'"
                                        v-model="form.complainant_first_name"
                                        placeholder="ex: JUAN"
                                        :error="hasError('complainant_first_name') ? errors.complainant_first_name[0] : ''"/>

                                    <ap-input
                                        type="text"
                                        :readonly="isLoading('store')"
                                        :label="'Middle Name'"
                                        v-model="form.complainant_middle_name"
                                        placeholder="ex: SANTIAGO"
                                        :error="hasError('complainant_middle_name') ? errors.complainant_middle_name[0] : ''"/>

                                    <ap-input
                                        type="text"
                                        :required="form.complainant_type == 1"
                                        :readonly="isLoading('store')"
                                        :label="'* Last Name'"
                                        v-model="form.complainant_last_name"
                                        placeholder="ex: DELA CRUZ"
                                        :error="hasError('complainant_last_name') ? errors.complainant_last_name[0] : ''"/>
                                </div>

                                <div class="ap-margin-top"
                                    v-show="form.complainant_type == 2">
                                    <ap-input
                                        type="text"
                                        :required="form.complainant_type == 2"
                                        :readonly="isLoading('store')"
                                        :label="'* Names'"
                                        v-model="form.complainant_group_name"
                                        placeholder="ex: J. DELA CRUZ & P. SANTIAGO"
                                        :error="hasError('complainant_group_name') ? errors.complainant_group_name[0] : ''"/>
                                </div>

                                <ap-input
                                    type="text"
                                    :required="true"
                                    :readonly="isLoading('store')"
                                    :label="'* Address'"
                                    v-model="form.complainant_address"
                                    placeholder="ex: 123 ST. STA. RITA, OLONGAPO CITY"
                                    :error="hasError('complainant_address') ? errors.complainant_address[0] : ''"/>

                                <ap-input
                                    class="ap-margin-xsmall-bottom"
                                    type="number"
                                    :readonly="isLoading('store')"
                                    :label="'* Mobile No.'"
                                    :placeholder="'ex. 09XX XXXX XXXX'"
                                    v-model="form.complainant_mobile_no"
                                    :error="hasError('complainant_mobile_no') ? errors.complainant_mobile_no[0] : ''"/>
                                <small class="ap-text-italic">
                                    <i class="lni lni-flag"></i> Mobile number allowed format (09227503074)
                                </small>
                            </div>
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <p class="ap-text-bold ap-text-underline ap-text-center">
                                    RESPONDENT
                                </p>

                                <ap-grid :gutter="'small'"
                                    class="ap-margin-medium-top">
                                    <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                        <label for="respondent-type-individual">
                                            <input class="ap-checkbox" id="respondent-type-individual" type="radio"
                                                :value="1"
                                                v-model="form.respondent_type">
                                            <span class="ap-margin-small-left">
                                                INDIVIDUAL
                                            </span>
                                        </label>
                                    </div>
                                    <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                        <label for="respondent-type-group">
                                            <input class="ap-checkbox" id="respondent-type-group" type="radio"
                                                :value="2"
                                                v-model="form.respondent_type">
                                            <span class="ap-margin-small-left">
                                                GROUP
                                            </span>
                                        </label>
                                    </div>
                                </ap-grid>

                                <div class="ap-margin-top"
                                    v-show="form.respondent_type == 1">
                                    <ap-input
                                        type="text"
                                        :required="form.respondent_type == 1"
                                        :readonly="isLoading('store')"
                                        :label="'* First Name'"
                                        v-model="form.respondent_first_name"
                                        placeholder="ex: JUAN"
                                        :error="hasError('respondent_first_name') ? errors.respondent_first_name[0] : ''"/>

                                    <ap-input
                                        type="text"
                                        :readonly="isLoading('store')"
                                        :label="'Middle Name'"
                                        v-model="form.respondent_middle_name"
                                        placeholder="ex: SANTIAGO"
                                        :error="hasError('respondent_middle_name') ? errors.respondent_middle_name[0] : ''"/>

                                    <ap-input
                                        type="text"
                                        :required="form.respondent_type == 1"
                                        :readonly="isLoading('store')"
                                        :label="'* Last Name'"
                                        v-model="form.respondent_last_name"
                                        placeholder="ex: DELA CRUZ"
                                        :error="hasError('respondent_last_name') ? errors.respondent_last_name[0] : ''"/>
                                </div>

                                <div class="ap-margin-top"
                                    v-show="form.respondent_type == 2">
                                    <ap-input
                                        type="text"
                                        :required="form.respondent_type == 2"
                                        :readonly="isLoading('store')"
                                        :label="'* Names'"
                                        v-model="form.respondent_group_name"
                                        placeholder="ex: J. DELA CRUZ & P. SANTIAGO"
                                        :error="hasError('respondent_group_name') ? errors.respondent_group_name[0] : ''"/>
                                </div>

                                <ap-input
                                    type="text"
                                    :readonly="isLoading('store')"
                                    :label="'Address'"
                                    v-model="form.respondent_address"
                                    placeholder="ex: 123 ST. STA. RITA, OLONGAPO CITY"
                                    :error="hasError('respondent_address') ? errors.respondent_address[0] : ''"/>

                                <ap-input
                                    class="ap-margin-xsmall-bottom"
                                    type="number"
                                    :readonly="isLoading('store')"
                                    :label="'Mobile No.'"
                                    :placeholder="'ex. 09XX XXXX XXXX'"
                                    v-model="form.respondent_mobile_no"
                                    :error="hasError('respondent_mobile_no') ? errors.respondent_mobile_no[0] : ''"/>
                                <small class="ap-text-italic">
                                    <i class="lni lni-flag"></i> Mobile number allowed format (09227503074)
                                </small>
                            </div>
                        </ap-grid>
                        
                        <p class="ap-text-bold ap-text-underline ap-text-center ap-margin-medium-top">
                            INCIDENT REPORT
                        </p>

                        <ap-input
                            list="incidentType"
                            type="text"
                            :required="true"
                            :readonly="isLoading('store')"
                            :label="'* Type of Incident'"
                            v-model="form.incident_type"
                            placeholder="ex: PHYSICAL INJURY"
                            :error="hasError('incident_type') ? errors.incident_type[0] : ''"/>
                        <datalist id="incidentType">
                            <option value="SEXUAL HARRASMENT" />
                            <option value="COLLECTION OF SUM OF MONEY" />
                            <option value="NON RENTAL ESTABLISHMENT" />
                            <option value="PHYSICAL INJURY" />
                            <option value="THREATS" />
                            <option value="DAMAGE TO PROPERTY" />
                            <option value="CYBER BULLYING" />
                        </datalist>

                        <ap-grid :gutter="'small'">
                            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                                <ap-input
                                    type="text"
                                    :required="true"
                                    :readonly="isLoading('store')"
                                    :label="'* Place of Incident'"
                                    v-model="form.incident_place"
                                    placeholder="ex: 123 STA. RITA, OLONGAPO CITY"
                                    :error="hasError('incident_place') ? errors.incident_place[0] : ''"/>
                            </div>
                            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                                <ap-input
                                    type="date"
                                    :required="true"
                                    :readonly="isLoading('store')"
                                    :label="'* Date of Incident'"
                                    v-model="form.incident_date"
                                    :error="hasError('incident_date') ? errors.incident_date[0] : ''"/>
                            </div>
                            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                                <ap-input
                                    type="time"
                                    :required="true"
                                    :readonly="isLoading('store')"
                                    :label="'* Time of Incident'"
                                    v-model="form.incident_time"
                                    :error="hasError('incident_time') ? errors.incident_time[0] : ''"/>
                            </div>
                        </ap-grid>

                        <div class="ap-margin-medium-top">
                            <label class="ap-form-label ap-text-bold"
                                :class="{ 'ap-text-danger' : hasError('incident_narrative') }">
                                * Narrative of the Incident
                            </label>
                            <textarea 
                                class="ap-textarea ap-textarea-message"
                                cols="30"
                                rows="15"
                                placeholder="type narrative of the incident here ..."
                                v-model="form.incident_narrative">
                            </textarea>

                            <small v-if="hasError('incident_narrative')"
                                class="ap-text-bold ap-text-danger">
                                {{errors.incident_narrative[0]}}
                            </small>
                        </div>

                    </div>

                </fieldset>
                
                <div class="ap-margin ap-text-right">
                    <router-link
                        v-if="!isLoading('store')"
                        class="ap-button ap-button-default ap-button-full-rounded ap-margin-small-right"
                        to="/blotters">
                        Cancel
                    </router-link>
                    <ap-button
                        type="submit"
                        :color="'primary'"
                        :rounded="true"
                        :loading="isLoading('store')">
                        Submit
                    </ap-button>
                </div>
            </form>
        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import { Form, Toast, Dater } from '@/utils';

import Http from '@/services';

import BarangayComponent from './content/barangay';

export default
{
    name: 'Main',

    components:
    {
        BarangayComponent
    },

    data()
    {
        return {
            errors: {},

            form:
            {
                barangayCode: '',
                blotter_date: '',
                blotter_status: 2,

                complainant_type: 1,
                complainant_group_name: '',
                complainant_first_name: '',
                complainant_middle_name: '',
                complainant_last_name: '',
                complainant_address: '',
                complainant_mobile_no: '',
                respondent_type: 1,
                respondent_group_name: '',
                respondent_first_name: '',
                respondent_middle_name: '',
                respondent_last_name: '',
                respondent_address: '',
                respondent_mobile_no: '',

                incident_type: '',
                incident_place: '',
                incident_date: '',
                incident_time: '',
                incident_narrative: '',

                registered_domain: 1,
            },

            barangay: {},
            barangayLoading: false,
        };
    },

    async created()
    {
        window.scrollTo(0,0);

        await this.initialize();

        await this.loadBarangay();
    },

    computed:
    {
        ...mapGetters({
            accessUser: 'auth/accessUser',
            isLoading: 'appBlotter/isLoading',
        }),

        isBarangay()
        {
            return this.accessUser.account_type.id == 2;
        },

        hasBarangay()
        {
            return Object.keys(this.barangay).length > 0;
        },

        blotterNo()
        {
            let caseNo = 'BLO-';
                caseNo += this.hasBarangay ? (this.barangay.barangay.psgc_code + '-') : '000000000-';
                caseNo += (Dater.format(this.form.blotter_date, 'mmddyy') + '-');
                caseNo += '###';
            
            return caseNo;
        }
    },

    methods:
    {
        ...mapActions({
            store: 'appBlotter/store',
        }),

        async submit()
        {
            this.errors = {};
            
            const response = await this.store({
                url: '/blotter',
                form: this.form,
            });

            if (response.status === 201)
            {
                Toast.success({
                    message: 'Blotter has been created.'
                });

                this.$router.push(`/blotters/${response.data.slug.code}`);
            }
            else if (response.status === 422)
            {
                window.scrollTo(0,0);

                this.errors = response.data.errors;

                Toast.error({
                    message: 'Kindly double check your form.'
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

        async loadBarangay()
        {
            if (!this.$route.query.barangay) return false;

            this.barangayLoading = true;

            const response = await Http.get(`/blotter/barangay/${this.$route.query.barangay}`);

            this.barangayLoading = false;

            if (response.status == 200)
            {
                this.form.barangayCode = response.data.slug.code;
                
                this.barangay = response.data;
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
                let message = 'Barangay not found. Please try again.';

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

        initialize()
        {
            this.form.blotter_date = Dater.rawToday();
            this.form.blotter_status = 2;

            this.form.complainant_first_name = '';
            this.form.complainant_middle_name = '';
            this.form.complainant_last_name = '';
            this.form.complainant_address = '';
            this.form.complainant_mobile_no = '';
            this.form.respondent_first_name = '';
            this.form.respondent_middle_name = '';
            this.form.respondent_last_name = '';
            this.form.respondent_address = '';
            this.form.respondent_mobile_no = '';

            this.form.incident_type = '';
            this.form.incident_place = '';
            this.form.incident_date = Dater.rawToday();
            this.form.incident_time = Dater.rawTime('H:i');
            this.form.incident_narrative = '';

            this.form.registered_domain = process.env.APP_DOMAIN_REGISTRATION;
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },
    },
}
</script>
