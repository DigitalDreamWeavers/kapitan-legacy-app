<template>
    <ap-modal
        :isOpen.sync="$parent.$data.conciliatorNoticeOfHearingSubpoenaModal"
        :isCenter="true">

        <ap-modal-body>
            <ap-modal-title>
                SUBPOENA (OPTIONAL)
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
                            <p class="ap-text-bold ap-text-italic ap-margin-remove">
                                SUBPOENAS
                            </p>

                            <ul class="ap-list ap-margin-small-top">
                                <li v-for="(item, index) in form.subpoenas"
                                    :key="index">

                                    <div class="ap-card ap-card-body ap-card-default ap-padding-small">
                                        <ap-grid :gutter="'small'">
                                            <div class="ap-width-expand">
                                                <small class="ap-text-bold ap-text-italic">
                                                    SUBPOENA {{index+1}}
                                                </small>
                                            </div>
                                            <div class="ap-text-right">
                                                <ap-button
                                                    v-if="form.subpoenas.length > 1"
                                                    data-tooltip="REMOVE"
                                                    :size="'small'"
                                                    :color="'danger'"
                                                    :text="true"
                                                    :outline="true"
                                                    @click="remove(index)">
                                                    <i class="lni lni-close"></i>
                                                </ap-button>
                                            </div>
                                        </ap-grid>
                                        <ap-grid :gutter="'small'">
                                            <div class="ap-width-1-1@s ap-width-2-3@m ap-width-2-3@l">
                                                <ap-input
                                                    type="text"
                                                    :required="true"
                                                    :label="'* Full Name'"
                                                    :placeholder="'ex. JUAN DELA CRUZ'"
                                                    v-model="item.full_name"
                                                    :error="hasError(`subpoenas.${index}.full_name`) ? errors[`subpoenas.${index}.full_name`] : ''" />
                                            </div>
                                            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                                                <ap-input
                                                    type="text"
                                                    :label="'Occupation'"
                                                    :placeholder="'ex. BUSINESSMAN'"
                                                    v-model="item.occupation"
                                                    :error="hasError(`subpoenas.${index}.occupation`) ? errors[`subpoenas.${index}.occupation`] : ''" />
                                            </div>
                                        </ap-grid>
                                    </div>
                                    
                                </li>
                                <li>
                                    <div>
                                        <small class="ap-text-danger ap-text-bold"
                                            v-if="hasError('subpoenas')">
                                            {{errors.subpoenas[0]}}
                                        </small>
                                    </div>
                                    
                                    <div class="ap-text-center">
                                        <ap-button
                                            type="button"
                                            data-tooltip="NEW"
                                            :size="'small'"
                                            :color="'primary'"
                                            :outline="true"
                                            @click="add()">
                                            ADD NEW
                                        </ap-button>
                                    </div>
                                </li>
                            </ul>

                            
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
                keyword: 'conciliator_notice_of_hearing_subpoena',
                scheduled_date: '',
                scheduled_time: '',
                subpoenas: [],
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

        add()
        {
            this.errors = {};

            let hasBlank = false;

            this.form.subpoenas.forEach(row => {
                if (!row.full_name) hasBlank = true;
            });

            if (hasBlank)
                return this.errors.subpoenas = ['Full name is required. Kindly fill-out the required input.'];

            this.form.subpoenas.push({
                full_name: '',
                occupation: '',
            });
        },

        remove(index)
        {
            this.form.subpoenas.splice(index, 1);
        },

        initialize()
        {
            this.form.scheduled_date = this.brgyCase.conciliation_notice_of_hearing_subpoena_scheduled_date
                ? this.brgyCase.conciliation_notice_of_hearing_subpoena_scheduled_date
                : Dater.rawToday();
            this.form.scheduled_time = this.brgyCase.conciliation_notice_of_hearing_subpoena_scheduled_time
                ? this.brgyCase.conciliation_notice_of_hearing_subpoena_scheduled_time
                : '08:00:00';
            this.form.subpoenas = this.brgyCase.conciliation_notice_of_hearing_subpoena_persons

            if (this.form.subpoenas.length == 0)
            {
                this.form.subpoenas.push({
                    full_name: '',
                    occupation: '',
                });
            }
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },

        closeModal()
        {
            this.$parent.toggleModal('conciliatorNoticeOfHearingSubpoena', false);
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
