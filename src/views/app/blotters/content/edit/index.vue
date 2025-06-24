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
                                BLOTTER NO.
                            </p>
                            <h4 class="ap-text-bold"
                                v-if="!isLoading('edit')">
                                {{form.blotter_no}}
                            </h4>
                            <ap-placeholder
                                v-else
                                :size="'medium'" />
                        </div>

                        <div class="ap-margin-top">

                            <ap-input
                                v-if="!isLoading('edit')"
                                type="date"
                                :required="true"
                                :readonly="isLoading('update')"
                                :label="'* Filing Date'"
                                v-model="form.blotter_date"
                                :error="hasError('blotter_date') ? errors.blotter_date[0] : ''"/>
                            <div v-else>
                                <label class="ap-form-label ap-text-bold">
                                    * Filing Date
                                </label>
                                <ap-placeholder
                                    :size="'medium'" />
                            </div>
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
                        
                        <p class="ap-text-bold ap-text-underline ap-text-center ap-margin-medium-top">
                            INCIDENT REPORT
                        </p>

                        <ap-input
                            v-if="!isLoading('edit')"
                            list="incidentType"
                            type="text"
                            :required="true"
                            :readonly="isLoading('update')"
                            :label="'* Type of Incident'"
                            v-model="form.incident_type"
                            placeholder="ex: PHYSICAL INJURY"
                            :error="hasError('incident_type') ? errors.incident_type[0] : ''"/>
                        <div v-else>
                            <label class="ap-form-label ap-text-bold">
                                * Type of Incident
                            </label>
                            <ap-placeholder
                                :size="'medium'" />
                        </div>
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
                                    v-if="!isLoading('edit')"
                                    type="text"
                                    :required="true"
                                    :readonly="isLoading('update')"
                                    :label="'* Place of Incident'"
                                    v-model="form.incident_place"
                                    placeholder="ex: 123 STA. RITA, OLONGAPO CITY"
                                    :error="hasError('incident_place') ? errors.incident_place[0] : ''"/>
                                <div v-else>
                                    <label class="ap-form-label ap-text-bold">
                                        * Place of Incident
                                    </label>
                                    <ap-placeholder
                                        :size="'medium'" />
                                </div>
                            </div>
                            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                                <ap-input
                                    v-if="!isLoading('edit')"
                                    type="date"
                                    :required="true"
                                    :readonly="isLoading('update')"
                                    :label="'* Date of Incident'"
                                    v-model="form.incident_date"
                                    :error="hasError('incident_date') ? errors.incident_date[0] : ''"/>
                                <div v-else>
                                    <label class="ap-form-label ap-text-bold">
                                        * Date of Incident
                                    </label>
                                    <ap-placeholder
                                        :size="'medium'" />
                                </div>
                            </div>
                            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                                <ap-input
                                    v-if="!isLoading('edit')"
                                    type="time"
                                    :required="true"
                                    :readonly="isLoading('update')"
                                    :label="'* Time of Incident'"
                                    v-model="form.incident_time"
                                    :error="hasError('incident_time') ? errors.incident_time[0] : ''"/>
                                <div v-else>
                                    <label class="ap-form-label ap-text-bold">
                                        * Time of Incident
                                    </label>
                                    <ap-placeholder
                                        :size="'medium'" />
                                </div>
                            </div>
                        </ap-grid>

                        <div class="ap-margin-medium-top">
                            <label class="ap-form-label ap-text-bold"
                                :class="{ 'ap-text-danger' : hasError('incident_narrative') }">
                                * Narrative of the Incident
                            </label>
                            <textarea
                                v-if="!isLoading('edit')"
                                class="ap-textarea ap-textarea-message"
                                cols="30"
                                rows="15"
                                placeholder="type narrative of the incident here ..."
                                v-model="form.incident_narrative">
                            </textarea>
                            <ap-placeholder
                                v-else
                                :size="'medium'" />

                            <small v-if="hasError('incident_narrative')"
                                class="ap-text-bold ap-text-danger">
                                {{errors.incident_narrative[0]}}
                            </small>
                        </div>

                        <div class="ap-margin-medium-top">
                            <label class="ap-form-label ap-text-bold"
                                :class="{ 'ap-text-danger' : hasError('incident_resolution') }">
                                * Resolution of the Incident
                            </label>
                            <textarea
                                v-if="!isLoading('edit')"
                                class="ap-textarea ap-textarea-message"
                                cols="30"
                                rows="15"
                                placeholder="type resolution of the incident here ..."
                                v-model="form.incident_resolution">
                            </textarea>
                            <ap-placeholder
                                v-else
                                :size="'medium'" />

                            <small v-if="hasError('incident_resolution')"
                                class="ap-text-bold ap-text-danger">
                                {{errors.incident_resolution[0]}}
                            </small>
                        </div>

                    </div>

                </fieldset>
                
                <div class="ap-margin ap-text-right">
                    <router-link
                        v-if="!isLoading('update')"
                        class="ap-button ap-button-default ap-button-full-rounded ap-margin-small-right"
                        :to="`/blotters/${$route.params.code}`">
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

import Http from '@/services';

export default
{
    name: 'Main',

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
            form: 'appBlotter/editForm',
            isLoading: 'appBlotter/isLoading',
        }),
    },

    methods:
    {
        ...mapActions({
            edit: 'appBlotter/edit',
            update: 'appBlotter/update',
        }),

        async submit()
        {
            this.errors = {};
            
            const response = await this.update({
                url: `/blotter/${this.$route.params.code}`,
                form: this.form,
            });

            if (response.status === 200)
            {
                Toast.success({
                    message: 'Blotter has been updated.'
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

        async loadForm()
        {
            await this.edit(`/blotter/${this.$route.params.code}/edit`);
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },
    },
}
</script>
