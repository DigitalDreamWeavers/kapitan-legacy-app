<template>
    <ap-modal
        :isOpen.sync="$parent.$data.conciliatorConcludingRepudiationModal"
        :isCenter="true">

        <ap-modal-body>
            <ap-modal-title>
                REPUDIATION
            </ap-modal-title>

            <hr class="ap-margin-small-top">

            <div class="ap-margin-top">
                
                <div class="ap-text-center">
                    <h5 class="ap-margin-remove">
                        {{brgyCase.case_no}}
                    </h5>
                    <p class="ap-text-italic ap-margin-remove-top">
                        {{brgyCase.case_title}}
                    </p>
                    <p class="ap-text-bold">
                        (<span class="ap-text-italic">{{brgyCase.case_level}}</span>) {{brgyCase.case_type}}
                    </p>
                </div>
                
                <form class="ap-form-stacked ap-margin-top"
                    @submit.prevent="submit()">
                    <fieldset class="ap-fieldset">

                        <ap-grid :gutter="'small'">
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <ap-input
                                    type="date"
                                    :required="true"
                                    :label="'* Scheduled Date'"
                                    v-model="form.scheduled_date"
                                    :error="hasError('scheduled_date') ? errors.scheduled_date[0] : ''" />
                            </div>
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <ap-input
                                    type="time"
                                    :required="true"
                                    :label="'* Scheduled Time'"
                                    v-model="form.scheduled_time"
                                    :error="hasError('scheduled_time') ? errors.scheduled_time[0] : ''" />
                            </div>
                        </ap-grid>

                        <div class="ap-margin-top">
                            <label class="ap-form-label ap-text-bold">
                                * Fraud Statement
                            </label>

                            <textarea
                                class="ap-textarea ap-textarea-message"
                                cols="30"
                                rows="10"
                                placeholder="enter your statement here..."
                                v-model="form.fraud_statement">
                            </textarea>
                        </div>

                        <div class="ap-margin-top">
                            <label class="ap-form-label ap-text-bold">
                                * Violence Statement
                            </label>

                            <textarea
                                class="ap-textarea ap-textarea-message"
                                cols="30"
                                rows="10"
                                placeholder="enter your statement here..."
                                v-model="form.violence_statement">
                            </textarea>
                        </div>

                        <div class="ap-margin-top">
                            <label class="ap-form-label ap-text-bold">
                                * Intimidation Statement
                            </label>

                            <textarea
                                class="ap-textarea ap-textarea-message"
                                cols="30"
                                rows="10"
                                placeholder="enter your statement here..."
                                v-model="form.intimidation_statement">
                            </textarea>
                        </div>
                    </fieldset>

                    <div class="ap-margin ap-text-right">
                        <ap-button
                            v-if="!submitLoading"
                            type="button"
                            class="ap-margin-small-right"
                            :outline="true"
                            @click="closeModal()">
                            Cancel
                        </ap-button>
                        <ap-button
                            type="submit"
                            :color="'primary'"
                            :loading="submitLoading">
                            Submit
                        </ap-button>
                    </div>
                </form>
            </div>
        </ap-modal-body>
    </ap-modal>
</template>

<script>
import { mapActions, mapGetters } from 'vuex';

import Http from '@/services';

import { Form, Toast, Dater } from '@/utils';

export default
{
    data()
    {
        return {
            errors: {},

            form:
            {
                keyword: 'conciliator_concluding_repudiation',
                scheduled_date: '',
                scheduled_time: '',
                fraud_statement: '',
                violence_statement: '',
                intimidation_statement: '',
            },

            submitLoading: false,
        };
    },

    created()
    {
        this.initialize();
    },

    computed:
    {
        ...mapGetters({
            brgyCase: 'appCase/selected',
        }),
    },

    methods:
    {
        ...mapActions({
            update: 'appCase/update',
        }),

        async submit()
        {
            this.errors = {};

            this.submitLoading = true;
            
            const response = await Http.put(
                `/case/${this.brgyCase.slug.code}/conciliator/manage`,
                this.form,
            );

            this.submitLoading = false;

            if (response.status === 200)
            {
                window.open(response.data.path, '_blank').focus();

                Toast.success({
                    message: 'Document has been downloaded.'
                });

                this.closeModal();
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

        initialize()
        {
            this.form.scheduled_date = this.brgyCase.conciliation_concluding_repudiation_scheduled_date
                ? this.brgyCase.conciliation_concluding_repudiation_scheduled_date
                : Dater.rawToday();
            this.form.scheduled_time = this.brgyCase.conciliation_concluding_repudiation_scheduled_time
                ? this.brgyCase.conciliation_concluding_repudiation_scheduled_time
                : '08:00:00';
            this.form.fraud_statement = this.brgyCase.conciliation_concluding_repudiation_fraud_statement
                ? this.brgyCase.conciliation_concluding_repudiation_fraud_statement
                : '';
            this.form.violence_statement = this.brgyCase.conciliation_concluding_repudiation_violence_statement
                ? this.brgyCase.conciliation_concluding_repudiation_violence_statement
                : '';
            this.form.intimidation_statement = this.brgyCase.conciliation_concluding_repudiation_intimidation_statement
                ? this.brgyCase.conciliation_concluding_repudiation_intimidation_statement
                : '';
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },

        closeModal()
        {
            this.$parent.toggleModal('conciliatorConcludingRepudiation', false);
        },
    },

    watch:
    {
        brgyCase()
        {
            this.initialize();
        },
    },
};
</script>
