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
                                v-if="!brgyCaseLoading('show')">
                                {{brgyCase.case_no}}
                            </h4>
                            <ap-placeholder
                                v-else
                                :size="'medium'" />

                            <p class="ap-margin-remove-top"
                                v-if="!brgyCaseLoading('show')">
                                ({{brgyCase.case_level}} LEVEL)
                            </p>
                            <ap-placeholder
                                v-else
                                :size="'small'" />
                        </div>

                        <div class="ap-margin-medium-top">

                            <ap-grid :gutter="'small'"
                                class="ap-margin-top">
                                <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                                    <ap-input
                                        type="date"
                                        :required="true"
                                        :readonly="isLoading('store')"
                                        :label="'* Scheduled Date'"
                                        v-model="form.scheduled_date"
                                        :error="hasError('scheduled_date') ? errors.scheduled_date[0] : ''"/>
                                </div>
                                <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                                    <ap-input
                                        type="time"
                                        :required="true"
                                        :readonly="isLoading('store')"
                                        :label="'* Scheduled Time'"
                                        v-model="form.scheduled_time"
                                        :error="hasError('scheduled_time') ? errors.scheduled_time[0] : ''"/>
                                </div>
                                <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                                    <ap-input
                                        type="number"
                                        :required="true"
                                        :readonly="isLoading('store')"
                                        :label="'* No. of Proceedings'"
                                        v-model="form.proceeding_no"
                                        :error="hasError('proceeding_no') ? errors.proceeding_no[0] : ''"/>
                                </div>
                            </ap-grid>

                            <div class="ap-margin-medium-top">
                                <label class="ap-form-label ap-text-bold"
                                    :class="{ 'ap-text-danger': hasError('proceedings') } ">
                                    * Proceedings
                                </label>
                                <textarea
                                    class="ap-textarea ap-textarea-message"
                                    cols="30"
                                    rows="20"
                                    required="true"
                                    :readonly="isLoading('store')"
                                    placeholder="type summary of proceedings here..."
                                    v-model="form.proceedings">
                                </textarea>

                                <small class="ap-text-bold ap-text-danger"
                                    v-if="hasError('proceedings')">
                                    {{errors.proceedings[0]}}
                                </small>
                            </div>
                        </div>
                    </div>

                </fieldset>

                <div class="ap-margin ap-text-right">
                    <router-link
                        v-if="!isLoading('store')"
                        class="ap-button ap-button-default ap-button-full-rounded ap-margin-small-right"
                        :to="`/cases/${$route.params.code}`">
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

export default
{
    name: 'Main',

    data()
    {
        return {
            errors: {},

            form:
            {
                scheduled_date: '',
                scheduled_time: '',
                proceeding_no: 1,
                proceedings: ''
            },
        };
    },

    async created()
    {
        window.scrollTo(0,0);

        await this.initialize();

        await this.load();
    },

    computed:
    {
        ...mapGetters({
            brgyCase: 'appCase/selected',
            brgyCaseLoading: 'appCase/isLoading',
            isLoading: 'appCaseProceeding/isLoading',
        }),

        hasBrgyCase()
        {
            return Object.keys(this.brgyCase).length > 0;
        },
    },

    methods:
    {
        ...mapActions({
            store: 'appCaseProceeding/store',
            show: 'appCase/show',
        }),

        async submit()
        {
            this.errors = {};
            
            const response = await this.store({
                url: `/case/${this.$route.params.code}/proceeding`,
                form: this.form,
            });

            if (response.status === 200)
            {
                Toast.success({
                    message: 'Case proceeding has been created.'
                });

                window.open(response.data.path, '_blank').focus();

                this.$router.push(`/cases/${this.$route.params.code}`);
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

        async load()
        {
            const response = await this.show(`/case/${this.$route.params.code}`);

            if (response.status == 200)
            {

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
            this.form.scheduled_date = Dater.rawToday();
            this.form.scheduled_time = '08:00';
            this.form.proceeding_no = 1;
            this.form.proceedings = '';
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },
    },
}
</script>
