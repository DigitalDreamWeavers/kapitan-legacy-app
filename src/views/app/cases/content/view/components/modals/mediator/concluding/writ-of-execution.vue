<template>
    <ap-modal
        :isOpen.sync="$parent.$data.concludingWritOfExecutionModal"
        :isCenter="true">

        <ap-modal-body>
            <ap-modal-title>
                WRIT OF EXECUTION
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

                        <ap-input
                            type="date"
                            :required="true"
                            :label="'* Amicable Settlement Date'"
                            v-model="form.amicable_settlement_date"
                            :error="hasError('amicable_settlement_date') ? errors.amicable_settlement_date[0] : ''" />

                        <div class="ap-margin-top">
                            <label class="ap-form-label ap-text-bold">
                                * Terms and Conditions
                            </label>
                            <textarea
                                class="ap-textarea ap-textarea-message"
                                cols="30"
                                rows="10"
                                placeholder="enter terms and conditions here.."
                                v-model="form.terms_and_conditions">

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
                keyword: 'mediator_concluding_writ_of_execution',
                amicable_settlement_date: '',
                terms_and_conditions: '',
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
                `/case/${this.brgyCase.slug.code}/mediator/manage`,
                this.form,
            );

            this.submitLoading = false;

            if (response.status === 200)
            {
                window.open(response.data.path, '_blank').focus();

                Toast.success({
                    message: 'Document has been downloaded.'
                });

                this.initialize();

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
            this.form.amicable_settlement_date = Dater.rawToday();
            this.form.terms_and_conditions = '';
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },

        closeModal()
        {
            this.$parent.toggleModal('concludingWritOfExecution', false);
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
