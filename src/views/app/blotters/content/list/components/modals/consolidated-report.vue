<template>
    <ap-modal
        :isOpen.sync="$parent.$data.consolidatedReportModal"
        :isCenter="true">

        <ap-modal-body>
            <ap-modal-title>
                Download Consolidated Report
            </ap-modal-title>

            <hr class="ap-margin-small-top">

            <div class="ap-margin-top">
                <p>
                    You are about to download a <span class="ap-text-bold">Consolidated Report</span>.
                </p>

                <p>
                    Might as well indicate the range of date on the form below.
                </p>

                <form class="ap-form-stacked"
                    @submit.prevent="submit()">
                    <fieldset class="ap-fieldset">
                        <ap-input
                            type="date"
                            :required="true"
                            :label="'* From'"
                            v-model="form.from" />

                        <ap-input
                            type="date"
                            :required="true"
                            :label="'* To'"
                            v-model="form.to" />

                        <div class="ap-margin-small-top"
                            v-if="hasError('date')">
                            <small class="ap-text-bold ap-text-danger">
                                <i class="fa fa-exclamation-triangle"></i> {{errors.date[0]}}
                            </small>
                        </div>
                    </fieldset>

                    <div class="ap-margin-medium-top ap-text-right">
                        <ap-button
                            v-if="!submitLoading"
                            type="button"
                            class="ap-margin-small-right"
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
import Http from '@/services';

import { Form, Toast, Dater } from '@/utils';

export default
{
    data()
    {
        return {
            errors: {},

            submitLoading: false,

            form:
            {
                from: '',
                to: '',
            },
        };
    },

    created()
    {
        this.initialize();
    },

    methods:
    {
        async submit()
        {
            this.errors = {};

            const fromDate = new Date(this.form.from);
            const toDate = new Date(this.form.to);

            if (fromDate.getTime() > toDate.getTime())
            {
                return this.errors.date = ['To date must be ahead of From date.'];
            }

            this.submitLoading = true;

            const response = await Http.get(
                `/blotters/consolidated/print?from=${this.form.from}&to=${this.form.to}`
            );

            this.submitLoading = false;

            if (response.status === 200)
            {
                window.open(response.data.path, '_blank');

                this.closeModal();

                Toast.success({
                    message: 'Consolidated report has been generated.'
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
            if (!this.$route.query.from || !this.$route.query.to)
            {
                this.form.from = Dater.rawToday();
                this.form.to = Dater.rawToday();
            }
            else
            {
                this.form.from = this.$route.query.from;
                this.form.to = this.$route.query.to;
            }
            
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },

        closeModal()
        {
            this.$parent.toggleModal('consolidatedReport', false);
        },
    },

    watch:
    {
        $route()
        {
            this.initialize();
        },
    },
};
</script>
