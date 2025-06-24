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
                                CASE NO.
                            </p>
                            <h4 class="ap-text-bold"
                                v-if="hasBarangay">
                                {{caseNo}}
                            </h4>
                            <p class="ap-text-italic"
                                v-else>
                                No selected barangay yet
                            </p>
                        </div>

                        <div class="ap-margin-top">
                            <p class="ap-text-bold ap-text-underline ap-text-center">
                                CASE DETAILS
                            </p>

                            <ap-grid :gutter="'small'"
                                class="ap-margin-top">
                                <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                    <ap-input
                                        type="date"
                                        :required="true"
                                        :readonly="isLoading('store')"
                                        :label="'* Case Filing Date'"
                                        v-model="form.case_filed_date"
                                        :error="hasError('case_filed_date') ? errors.case_filed_date[0] : ''"/>
                                </div>
                                <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                    <div class="ap-margin">
                                        <label class="ap-form-label ap-text-bold"
                                            :class="{ 'ap-text-danger': hasError('case_level') }">
                                            * Case Level
                                        </label>
                                        <select class="ap-select"
                                            v-if="!isLoading('types')"
                                            v-model="form.case_level"
                                            :readonly="isLoading('store')">
                                            <option :value="''">-- select case level --</option>
                                            <option :value="'MEDIATION'">MEDIATION</option>
                                            <option :value="'CONCILIATION'">CONCILIATION</option>
                                            <option :value="'CFA'">CFA</option>
                                        </select>
                                        <ap-placeholder
                                            v-else
                                            :size="'medium'" />

                                        <small class="ap-text-bold ap-text-danger"
                                            v-if="hasError('case_level')">
                                            {{errors.case_level[0]}}
                                        </small>
                                    </div>
                                </div>
                            </ap-grid>

                            <ap-grid :gutter="'small'">
                                <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                    <ap-input
                                        list="natureOfCase"
                                        type="text"
                                        :required="true"
                                        :readonly="isLoading('update')"
                                        :label="'* Nature of Case'"
                                        :placeholder="'ex. CRIMINAL'"
                                        v-model="form.nature_of_case"
                                        :error="hasError('nature_of_case') ? errors.nature_of_case[0] : ''"/>
                                    <datalist id="natureOfCase">
                                        <option value="CIVIL" />
                                        <option value="CRIMINAL" />
                                    </datalist>
                                </div>
                                <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                    <ap-input
                                        list="caseType"
                                        type="text"
                                        :required="true"
                                        :readonly="isLoading('store')"
                                        :label="'* Case For'"
                                        v-model="form.case_type"
                                        placeholder="ex: PHYSICAL INJURY"
                                        :error="hasError('case_type') ? errors.case_type[0] : ''"/>

                                    <datalist id="caseType">
                                        <option value="SEXUAL HARRASMENT" />
                                        <option value="COLLECTION OF SUM OF MONEY" />
                                        <option value="NON RENTAL ESTABLISHMENT" />
                                        <option value="PHYSICAL INJURY" />
                                        <option value="THREATS" />
                                        <option value="DAMAGE TO PROPERTY" />
                                        <option value="CYBER BULLYING" />
                                    </datalist>
                                </div>
                            </ap-grid>

                            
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
                    </div>

                    <committees-component />

                </fieldset>

                
                <div class="ap-margin ap-text-right">
                    <router-link
                        v-if="!isLoading('store')"
                        class="ap-button ap-button-default ap-button-full-rounded ap-margin-small-right"
                        to="/cases">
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
import CommitteesComponent from './content/committees';

export default
{
    name: 'Main',

    components:
    {
        BarangayComponent,
        CommitteesComponent
    },

    data()
    {
        return {
            errors: {},

            form:
            {
                barangayCode: '',
                case_file_date: '',
                case_type: '',
                case_level: '',
                nature_of_case: '',
                case_status: 1,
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

                punong_barangay_name: 'HON. ',
                punong_barangay_position: 'PUNONG BARANGAY',
                barangay_secretary_name: 'MR./MS.',
                barangay_secretary_position: 'BARANGAY SECRETARY',
                lupon_chairman_name: 'HON. ',
                lupon_chairman_position: 'LUPON CHAIRMAN',
                lupon_secretary_name: 'MR./MS.',
                lupon_secretary_position: 'LUPON SECRETARY',
                pangkat_chairman_name: 'HON.',
                pangkat_chairman_position: 'PANGKAT CHAIRMAN',
                pangkat_secretary_name: 'MR./MS.',
                pangkat_secretary_position: 'PANGKAT SECRETARY',
                pangkat_member_name: 'MR./MS.',
                pangkat_member_position: 'PANGKAT MEMBER',
                warrant_officer_name: 'MR./MS.',
                warrant_officer_position: 'WARRANT OFFICER',

                registered_domain: 1,
            },

            barangay: {},
            barangayLoading: false,

            casePrefix: 'CASE',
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
            isLoading: 'appCase/isLoading',
        }),

        isBarangay()
        {
            return this.accessUser.account_type.id == 2;
        },

        hasBarangay()
        {
            return Object.keys(this.barangay).length > 0;
        },

        caseNo()
        {
            let caseNo = this.barangay.case_setting_prefix + '-';
                caseNo += this.hasBarangay ? (this.barangay.barangay.psgc_code + '-') : '000000000-';
                caseNo += (Dater.format(this.form.case_filed_date, 'mmddyy') + '-');
                caseNo += '###';
            
            return caseNo;
        }
    },

    methods:
    {
        ...mapActions({
            store: 'appCase/store',
        }),

        async submit()
        {
            this.errors = {};
            
            const response = await this.store({
                url: '/case',
                form: this.form,
            });

            if (response.status === 201)
            {
                Toast.success({
                    message: 'Case has been created.'
                });

                this.$router.push(`/cases/${response.data.slug.code}`);
            }
            else if (response.status === 422)
            {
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

            const response = await Http.get(`/case/barangay/${this.$route.query.barangay}`);

            this.barangayLoading = false;

            if (response.status == 200)
            {
                this.form.barangayCode = response.data.slug.code;
                
                this.barangay = response.data;

                const caseSetting = response.data.case_setting;

                if (caseSetting)
                {
                    this.form.punong_barangay_name = caseSetting.punong_barangay_name;
                    this.form.punong_barangay_position = caseSetting.punong_barangay_position;
                    this.form.barangay_secretary_name = caseSetting.barangay_secretary_name;
                    this.form.barangay_secretary_position = caseSetting.barangay_secretary_position;
                    this.form.lupon_chairman_name = caseSetting.lupon_chairman_name;
                    this.form.lupon_chairman_position = caseSetting.lupon_chairman_position;
                    this.form.lupon_secretary_name = caseSetting.lupon_secretary_name;
                    this.form.lupon_secretary_position = caseSetting.lupon_secretary_position;
                    this.form.pangkat_chairman_name = caseSetting.pangkat_chairman_name;
                    this.form.pangkat_chairman_position = caseSetting.pangkat_chairman_position;
                    this.form.pangkat_secretary_name = caseSetting.pangkat_secretary_name;
                    this.form.pangkat_secretary_position = caseSetting.pangkat_secretary_position;
                    this.form.pangkat_member_name = caseSetting.pangkat_member_name;
                    this.form.pangkat_member_position = caseSetting.pangkat_member_position;
                    this.form.warrant_officer_name = caseSetting.warrant_officer_name;
                    this.form.warrant_officer_position = caseSetting.warrant_officer_position;
                }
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
            this.form.case_filed_date = Dater.rawToday();
            this.form.case_type = '';
            this.form.case_level = 'MEDIATION';
            this.form.case_status = 1;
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

            this.form.punong_barangay_name = 'HON. ';
            this.form.punong_barangay_position = 'PUNONG BARANGAY';
            this.form.barangay_secretary_name = 'MR./MS.';
            this.form.barangay_secretary_position = 'BARANGAY SECRETARY';
            this.form.lupon_chairman_name = 'HON. ';
            this.form.lupon_chairman_position = 'LUPON CHAIRMAN';
            this.form.lupon_secretary_name = 'MR./MS.';
            this.form.lupon_secretary_position = 'LUPON SECRETARY';
            this.form.pangkat_chairman_name = 'HON.';
            this.form.pangkat_chairman_position = 'PANGKAT CHAIRMAN';
            this.form.pangkat_secretary_name = 'MR./MS.';
            this.form.pangkat_secretary_position = 'PANGKAT SECRETARY';
            this.form.pangkat_member_name = 'MR./MS.';
            this.form.pangkat_member_position = 'PANGKAT MEMBER';
            this.form.warrant_officer_name = 'MR./MS.';
            this.form.warrant_officer_position = 'WARRANT OFFICER';

            this.form.registered_domain = process.env.APP_DOMAIN_REGISTRATION;
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },
    },
}
</script>
