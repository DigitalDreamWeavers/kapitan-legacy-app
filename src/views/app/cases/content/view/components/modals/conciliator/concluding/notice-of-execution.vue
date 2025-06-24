<template>
    <ap-modal
        :isOpen.sync="$parent.$data.conciliatorConcludingNoticeOfExecutionModal"
        :isCenter="true">

        <ap-modal-body>
            <ap-modal-title>
                NOTICE OF EXECUTION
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
                                    :label="'* Last Settlement Date'"
                                    v-model="form.last_settlement_date"
                                    :error="hasError('last_settlement_date') ? errors.last_settlement_date[0] : ''" />
                            </div>
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <ap-input
                                    type="number"
                                    step=".01"
                                    :required="true"
                                    :label="'* Settlement Amount'"
                                    v-model="form.amount"
                                    :error="hasError('amount') ? errors.amount[0] : ''" />
                            </div>
                        </ap-grid>

                        <ap-input
                            type="text"
                            :required="true"
                            :label="'* Obliged Party'"
                            v-model="form.obliged_party"
                            :error="hasError('obliged_party') ? errors.obliged_party[0] : ''" />

                        <div class="ap-margin-top">
                            <label class="ap-form-label ap-text-bold">
                                * Settlement/Arbitration
                            </label>

                            <textarea
                                class="ap-textarea ap-textarea-message"
                                cols="30"
                                rows="10"
                                placeholder="enter your statement here..."
                                v-model="form.statement">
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
                keyword: 'conciliator_concluding_notice_of_execution',
                last_settlement_date: '',
                obliged_party: '',
                amount: 0.00,
                statement: '',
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
            this.form.last_settlement_date = this.brgyCase.conciliation_concluding_notice_of_execution_last_settlement_date
                ? this.brgyCase.conciliation_concluding_notice_of_execution_last_settlement_date
                : Dater.rawToday();
            this.form.obliged_party = this.brgyCase.conciliation_concluding_notice_of_execution_obliged_party
                ? this.brgyCase.conciliation_concluding_notice_of_execution_obliged_party
                : '';
            this.form.amount = this.brgyCase.conciliation_concluding_notice_of_execution_amount
                ? this.brgyCase.conciliation_concluding_notice_of_execution_amount
                : 0.00;
            this.form.statement = this.brgyCase.conciliation_concluding_notice_of_execution_statement
                ? this.brgyCase.conciliation_concluding_notice_of_execution_statement
                : '';
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },

        closeModal()
        {
            this.$parent.toggleModal('conciliatorConcludingNoticeOfExecution', false);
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
