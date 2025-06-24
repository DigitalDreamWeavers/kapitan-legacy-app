<template>
    <div class="ap-margin-auto ap-width-xxlarge ap-margin-top">
        <div class="card card-body ap-padding border-top border-primary border-0 border-4">
            <div>
                <label >Fill-out the form appropriately.</label>
            </div>
            
            <form class="ap-form-stacked ap-margin-top"
                @submit.prevent="submit()">
                <fieldset class="ap-fieldset">

                    <div class="ap-card ap-card-body ap-card-small ap-card-default">
                        <div class="ap-text-center">
                            <p class="ap-text-bold ap-text-underline ap-text-center">
                                CASE NO.
                            </p>
                            <h4 class="ap-text-bold"
                                v-if="!isLoading('edit')">
                                {{form.case_no}}
                            </h4>
                            <ap-placeholder
                                v-else
                                :size="'medium'" />
                        </div>

                        <div class="ap-margin-top">
                            <p class="ap-text-bold ap-text-underline ap-text-center">
                                CASE DETAILS
                            </p>

                            <ap-grid :gutter="'small'"
                                class="ap-margin-medium-top">
                                <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                    <ap-input
                                        v-if="!isLoading('edit')"
                                        type="date"
                                        :required="true"
                                        :readonly="isLoading('update')"
                                        :label="'* Case Filing Date'"
                                        v-model="form.case_filed_date"
                                        :error="hasError('case_filed_date') ? errors.case_filed_date[0] : ''"/>
                                    <div v-else>
                                        <label class="ap-form-label ap-text-bold">
                                            * Case Filing Date
                                        </label>
                                        <ap-placeholder
                                            :size="'medium'" />
                                    </div>
                                </div>
                                <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                    <div class="ap-margin">
                                        <label class="ap-form-label ap-text-bold"
                                            :class="{ 'ap-text-danger': hasError('case_level') }">
                                            * Case Level
                                        </label>
                                        <select class="ap-select"
                                            v-if="!isLoading('edit') && !isLoading('types')"
                                            v-model="form.case_level"
                                            :readonly="isLoading('update')">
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
                                        v-if="!isLoading('edit')"
                                        list="natureOfCase"
                                        type="text"
                                        :required="true"
                                        :readonly="isLoading('update')"
                                        :label="'* Nature of Case'"
                                        :placeholder="'ex. CRIMINAL'"
                                        v-model="form.nature_of_case"
                                        :error="hasError('nature_of_case') ? errors.nature_of_case[0] : ''"/>
                                    <div v-else>
                                        <label class="ap-form-label ap-text-bold">
                                            * Nature of Case
                                        </label>
                                        <ap-placeholder
                                            :size="'medium'" />
                                    </div>
                                    <datalist id="natureOfCase">
                                        <option value="CIVIL" />
                                        <option value="CRIMINAL" />
                                    </datalist>
                                </div>
                                <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                    <ap-input
                                        v-if="!isLoading('edit')"
                                        list="caseType"
                                        type="text"
                                        :required="true"
                                        :readonly="isLoading('update')"
                                        :label="'* Case For'"
                                        v-model="form.case_type"
                                        placeholder="ex: PHYSICAL INJURY"
                                        :error="hasError('case_type') ? errors.case_type[0] : ''"/>
                                    <div v-else>
                                        <label class="ap-form-label ap-text-bold">
                                            * Case For
                                        </label>
                                        <ap-placeholder
                                            :size="'medium'" />
                                    </div>
                                </div>
                                
                            </ap-grid>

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
                        
                        <ap-grid
                            class="ap-margin-medium-top">

                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <p class="ap-text-bold ap-text-underline ap-text-center">
                                    COMPLAINANT
                                </p>

                                <ap-grid :gutter="'small'"
                                    v-if="!isLoading('edit')"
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
                                <ap-placeholder
                                    v-else
                                    :size="'medium'" />

                                <div class="ap-margin-top"
                                    v-if="!isLoading('edit') && form.complainant_type == 1">
                                    <ap-input
                                        v-if="!isLoading('edit')"
                                        type="text"
                                        :required="true"
                                        :readonly="isLoading('update')"
                                        :label="'* First Name'"
                                        v-model="form.complainant_first_name"
                                        placeholder="ex: JUAN"
                                        :error="hasError('complainant_first_name') ? errors.complainant_first_name[0] : ''"/>
                                    <div v-else>
                                        <label class="ap-form-label ap-text-bold">
                                            * First Name
                                        </label>
                                        <ap-placeholder
                                            :size="'medium'" />
                                    </div>

                                    <ap-input
                                        v-if="!isLoading('edit')"
                                        type="text"
                                        :readonly="isLoading('update')"
                                        :label="'Middle Name'"
                                        v-model="form.complainant_middle_name"
                                        placeholder="ex: SANTIAGO"
                                        :error="hasError('complainant_middle_name') ? errors.complainant_middle_name[0] : ''"/>
                                    <div v-else>
                                        <label class="ap-form-label ap-text-bold">
                                            Middle Name
                                        </label>
                                        <ap-placeholder
                                            :size="'medium'" />
                                    </div>

                                    <ap-input
                                        v-if="!isLoading('edit')"
                                        type="text"
                                        :required="true"
                                        :readonly="isLoading('update')"
                                        :label="'* Last Name'"
                                        v-model="form.complainant_last_name"
                                        placeholder="ex: DELA CRUZ"
                                        :error="hasError('complainant_last_name') ? errors.complainant_last_name[0] : ''"/>
                                    <div v-else>
                                        <label class="ap-form-label ap-text-bold">
                                            * Last Name
                                        </label>
                                        <ap-placeholder
                                            :size="'medium'" />
                                    </div>
                                </div>

                                <div class="ap-margin-top"
                                    v-show="!isLoading('edit') && form.complainant_type == 2">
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
                                    v-if="!isLoading('edit')"
                                    type="text"
                                    :required="true"
                                    :readonly="isLoading('update')"
                                    :label="'* Address'"
                                    v-model="form.complainant_address"
                                    placeholder="ex: 123 ST. STA. RITA, OLONGAPO CITY"
                                    :error="hasError('complainant_address') ? errors.complainant_address[0] : ''"/>
                                <div v-else>
                                    <label class="ap-form-label ap-text-bold">
                                        * Address
                                    </label>
                                    <ap-placeholder
                                        :size="'medium'" />
                                </div>

                                <ap-input
                                    v-if="!isLoading('edit')"
                                    class="ap-margin-xsmall-bottom"
                                    type="number"
                                    :readonly="isLoading('update')"
                                    :label="'* Mobile No.'"
                                    :placeholder="'ex. 09XX XXXX XXXX'"
                                    v-model="form.complainant_mobile_no"
                                    :error="hasError('complainant_mobile_no') ? errors.complainant_mobile_no[0] : ''"/>
                                <div v-else>
                                    <label class="ap-form-label ap-text-bold">
                                        * Mobile No.
                                    </label>
                                    <ap-placeholder
                                        :size="'medium'" />
                                </div>

                                <small class="ap-text-italic"
                                    v-if="!isLoading('edit')">
                                    <i class="lni lni-flag"></i> Mobile number allowed format (09227503074)
                                </small>
                            </div>
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <p class="ap-text-bold ap-text-underline ap-text-center">
                                    RESPONDENT
                                </p>

                                <ap-grid :gutter="'small'"
                                    v-if="!isLoading('edit')"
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
                                <ap-placeholder
                                    v-else
                                    :size="'medium'" />

                                <div v-if="!isLoading('edit') && form.respondent_type == 1">
                                    <ap-input
                                        v-if="!isLoading('edit')"
                                        type="text"
                                        :required="true"
                                        :readonly="isLoading('update')"
                                        :label="'* First Name'"
                                        v-model="form.respondent_first_name"
                                        placeholder="ex: JUAN"
                                        :error="hasError('respondent_first_name') ? errors.respondent_first_name[0] : ''"/>
                                    <div v-else>
                                        <label class="ap-form-label ap-text-bold">
                                            * First Name
                                        </label>
                                        <ap-placeholder
                                            :size="'medium'" />
                                    </div>

                                    <ap-input
                                        v-if="!isLoading('edit')"
                                        type="text"
                                        :readonly="isLoading('update')"
                                        :label="'Middle Name'"
                                        v-model="form.respondent_middle_name"
                                        placeholder="ex: SANTIAGO"
                                        :error="hasError('respondent_middle_name') ? errors.respondent_middle_name[0] : ''"/>
                                    <div v-else>
                                        <label class="ap-form-label ap-text-bold">
                                            Middle Name
                                        </label>
                                        <ap-placeholder
                                            :size="'medium'" />
                                    </div>

                                    <ap-input
                                        v-if="!isLoading('edit')"
                                        type="text"
                                        :required="true"
                                        :readonly="isLoading('update')"
                                        :label="'* Last Name'"
                                        v-model="form.respondent_last_name"
                                        placeholder="ex: DELA CRUZ"
                                        :error="hasError('respondent_last_name') ? errors.respondent_last_name[0] : ''"/>
                                    <div v-else>
                                        <label class="ap-form-label ap-text-bold">
                                            * Last Name
                                        </label>
                                        <ap-placeholder
                                            :size="'medium'" />
                                    </div>
                                </div>

                                <div class="ap-margin-top"
                                    v-show="!isLoading('edit') && form.respondent_type == 2">
                                    <ap-input
                                        type="text"
                                        :required="form.respondent_type == 2"
                                        :readonly="isLoading('update')"
                                        :label="'* Names'"
                                        v-model="form.respondent_group_name"
                                        placeholder="ex: J. DELA CRUZ & P. SANTIAGO"
                                        :error="hasError('respondent_group_name') ? errors.respondent_group_name[0] : ''"/>
                                </div>

                                <ap-input
                                    v-if="!isLoading('edit')"
                                    type="text"
                                    :readonly="isLoading('update')"
                                    :label="'Address'"
                                    v-model="form.respondent_address"
                                    placeholder="ex: 123 ST. STA. RITA, OLONGAPO CITY"
                                    :error="hasError('respondent_address') ? errors.respondent_address[0] : ''"/>
                                <div v-else>
                                    <label class="ap-form-label ap-text-bold">
                                        Address
                                    </label>
                                    <ap-placeholder
                                        :size="'medium'" />
                                </div>

                                <ap-input
                                    v-if="!isLoading('edit')"
                                    class="ap-margin-xsmall-bottom"
                                    type="number"
                                    :readonly="isLoading('update')"
                                    :label="'Mobile No.'"
                                    :placeholder="'ex. 09XX XXXX XXXX'"
                                    v-model="form.respondent_mobile_no"
                                    :error="hasError('respondent_mobile_no') ? errors.respondent_mobile_no[0] : ''"/>
                                <div v-else>
                                    <label class="ap-form-label ap-text-bold">
                                        Mobile No.
                                    </label>
                                    <ap-placeholder
                                        :size="'medium'" />
                                </div>
                                <small class="ap-text-italic"
                                    v-if="!isLoading('edit')">
                                    <i class="lni lni-flag"></i> Mobile number allowed format (09227503074)
                                </small>
                            </div>
                        </ap-grid>

                        <div class="ap-margin-medium-top">
                            <p class="ap-text-bold ap-text-underline ap-text-center">
                                OTHER CASE DETAILS
                            </p>

                            <ap-grid :gutter="'small'"
                                class="ap-margin-medium-top">
                                <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                                    <div class="ap-margin">
                                        <ap-input
                                            v-if="!isLoading('edit')"
                                            list="actionTaken"
                                            type="text"
                                            :readonly="isLoading('update')"
                                            :label="'Action Taken'"
                                            :placeholder="'ex. MEDIATION'"
                                            v-model="form.action_taken"
                                            :error="hasError('action_taken') ? errors.action_taken[0] : ''"/>
                                        <div v-else>
                                            <label class="ap-form-label ap-text-bold">
                                                Action Taken
                                            </label>
                                            <ap-placeholder
                                                :size="'medium'" />
                                        </div>
                                        <datalist id="actionTaken">
                                            <option value="MEDIATION" />
                                            <option value="CONCILIATION" />
                                        </datalist>

                                    </div>
                                </div>
                                <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                                    <ap-input
                                        v-if="!isLoading('edit')"
                                        list="statusOfCompliance"
                                        type="text"
                                        :readonly="isLoading('update')"
                                        :label="'Status of Compliance'"
                                        :placeholder="'ex. ON-GOING'"
                                        v-model="form.status_of_compliance"
                                        :error="hasError('status_of_compliance') ? errors.status_of_compliance[0] : ''"/>
                                    <div v-else>
                                        <label class="ap-form-label ap-text-bold">
                                            Status of Compliance
                                        </label>
                                        <ap-placeholder
                                            :size="'medium'" />
                                    </div>
                                    <datalist id="statusOfCompliance">
                                        <option value="ON-GOING" />
                                        <option value="SETTLED" />
                                        <option value="UNSETTLED" />
                                        <option value="COMPLETED" />
                                        <option value="DISMISSED" />
                                        <option value="CFA" />
                                    </datalist>
                                </div>
                                <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                                    <ap-input
                                        v-if="!isLoading('edit')"
                                        type="text"
                                        :readonly="isLoading('update')"
                                        :label="'Remarks'"
                                        :placeholder="'ex. SETTLED'"
                                        v-model="form.remarks"
                                        :error="hasError('remarks') ? errors.remarks[0] : ''"/>
                                    <div v-else>
                                        <label class="ap-form-label ap-text-bold">
                                            Remarks
                                        </label>
                                        <ap-placeholder
                                            :size="'medium'" />
                                    </div>
                                </div>
                            </ap-grid>

                            <ap-grid :gutter="'small'">
                                <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                                    <ap-input
                                        v-if="!isLoading('edit')"
                                        type="date"
                                        :readonly="isLoading('update')"
                                        :label="'Date of Initial Confrontation'"
                                        v-model="form.initial_confrontation_date"
                                        :error="hasError('initial_confrontation_date') ? errors.initial_confrontation_date[0] : ''"/>
                                    <div v-else>
                                        <label class="ap-form-label ap-text-bold">
                                            Date of Initial Confrontation
                                        </label>
                                        <ap-placeholder
                                            :size="'medium'" />
                                    </div>
                                </div>
                                <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                                    <ap-input
                                        v-if="!isLoading('edit')"
                                        type="date"
                                        :readonly="isLoading('update')"
                                        :label="'Date of Settlement or Award'"
                                        v-model="form.settlement_or_award_date"
                                        :error="hasError('settlement_or_award_date') ? errors.settlement_or_award_date[0] : ''"/>
                                    <div v-else>
                                        <label class="ap-form-label ap-text-bold">
                                            Date of Settlement or Award
                                        </label>
                                        <ap-placeholder
                                            :size="'medium'" />
                                    </div>
                                </div>
                                <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                                    <ap-input
                                        v-if="!isLoading('edit')"
                                        type="date"
                                        :readonly="isLoading('update')"
                                        :label="'Date of Execution of Settlement or Award'"
                                        v-model="form.execution_of_settlement_or_award_date"
                                        :error="hasError('execution_of_settlement_or_award_date') ? errors.execution_of_settlement_or_award_date[0] : ''"/>
                                    <div v-else>
                                        <label class="ap-form-label ap-text-bold">
                                            Date of Execution of Settlement or Award
                                        </label>
                                        <ap-placeholder
                                            :size="'medium'" />
                                    </div>
                                </div>
                            </ap-grid>

                            <div class="ap-margin-top">
                                <label class="ap-form-label ap-text-bold"
                                    :class="{ 'ap-text-danger': hasError('main_point_of_agreement') }">
                                    Main Point of Agreement
                                </label>
                                <textarea
                                    v-if="!isLoading('edit')"
                                    class="ap-textarea ap-textarea-message"
                                    cols="30"
                                    rows="5"
                                    :placeholder="'enter main point of agreement here...'"
                                    v-model="form.main_point_of_agreement">
                                </textarea>
                                <ap-placeholder
                                    v-else
                                    :size="'medium'" />

                                <small class="ap-text-bold ap-text-danger"
                                    v-if="hasError('main_point_of_agreement')">
                                    {{errors.main_point_of_agreement[0]}}
                                </small>
                            </div>

                        </div>
                    </div>

                    <committees-component />

                </fieldset>

                
                <div class="ap-margin ap-text-right"
                    v-if="!isLoading('edit')">
                    <router-link
                        v-if="!isLoading('update')"
                        class="ap-button ap-button-default ap-button-full-rounded ap-margin-small-right"
                        :to="`/cases/${$route.params.code}`">
                        Cancel
                    </router-link>
                    <ap-button
                        type="submit"
                        :color="'primary'"
                        :rounded="true"
                        :loading="isLoading('update')">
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

import CommitteesComponent from './content/committees';

export default
{
    name: 'Main',

    components:
    {
        CommitteesComponent
    },

    data()
    {
        return {
            errors: {},
        };
    },

    created()
    {
        window.scrollTo(0,0);

        this.loadForm();
    },

    computed:
    {
        ...mapGetters({
            form: 'appCase/editForm',
            isLoading: 'appCase/isLoading',
        }),
    },

    methods:
    {
        ...mapActions({
            edit: 'appCase/edit',
            update: 'appCase/update',
            loadPrerequisite: 'appCase/loadPrerequisite',
        }),

        async loadForm()
        {
            const response = await this.edit(`/case/${this.$route.params.code}/edit`);

            if (response.status == 200)
            {
                this.loadOfficials();

                this.loadMembers();

                this.loadOfficers();
            }
        },

        async submit()
        {
            this.errors = {};
            
            const response = await this.update({
                url: `/case/${this.$route.params.code}`,
                form: this.form,
            });

            if (response.status === 200)
            {
                Toast.success({
                    message: 'Case has been updated.'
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

        async loadOfficials()
        {
            this.loadPrerequisite({
                url: `/case/officials/${this.form.barangay.slug.code}`,
                action: 'officials'
            });
        },

        async loadMembers()
        {
            this.loadPrerequisite({
                url: `/case/case-members/${this.form.barangay.slug.code}`,
                action: 'members'
            });
        },

        async loadOfficers()
        {
            this.loadPrerequisite({
                url: `/case/case-officers/${this.form.barangay.slug.code}`,
                action: 'officers'
            });
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },
    },
}
</script>
