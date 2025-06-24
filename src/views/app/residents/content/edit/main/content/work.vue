<template>
    <div class="ap-margin-small-top">

        <div class="ap-card ap-card-body ap-card-default ap-padding-small ap-margin-small-top"
            v-for="(item, index) in form.work_experiences"
            :key="index">

            <ap-grid :gutter="'small'">
                <div class="ap-width-expand@m">
                    <p class="ap-text-bold">
                        WORK EXPERIENCE {{ index+1 }}
                    </p>
                </div>
                <div class="ap-text-right@m"    
                    v-if="form.work_experiences.length > 1">
                    <ap-button
                        type="button"
                        :size="'small'"
                        :color="'danger'"
                        :outline="true"
                        :rounded="true"
                        @click="removeWork(index)">
                        REMOVE
                    </ap-button>
                </div>
            </ap-grid>

            <ap-grid :gutter="'small'">
                <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                    <ap-input
                        type="text"
                        :readonly="isLoading('update')"
                        :label="'Position'"
                        :placeholder="'ex. SOFTWARE DEVELOPER'"
                        v-model="item.position"
                        :error="hasError(`work_experiences.${index}.position`) ? errors[`work_experiences.${index}.position`][0] : ''"/>
                </div>
                <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                    <ap-input
                        type="text"
                        :readonly="isLoading('update')"
                        :label="'Company/Business Name'"
                        :placeholder="'ex. ASHTON DATA LLC'"
                        v-model="item.company"
                        :error="hasError(`work_experiences.${index}.company`) ? errors[`work_experiences.${index}.company`][0] : ''"/>
                </div>
            </ap-grid>

            <ap-grid :gutter="'small'">
                <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                    <ap-input
                        type="date"
                        :readonly="isLoading('update')"
                        :label="'Start Date'"
                        v-model="item.start_date"
                        :error="hasError(`work_experiences.${index}.start_date`) ? errors[`work_experiences.${index}.start_date`][0] : ''"/>
                </div>
                <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                    <ap-input
                        type="date"
                        :readonly="isLoading('update')"
                        :label="'End Date'"
                        v-model="item.end_date"
                        :error="hasError(`work_experiences.${index}.end_date`) ? errors[`work_experiences.${index}.end_date`][0] : ''"/>
                </div>
                <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                    <ap-input
                        list="employmentType"
                        type="text"
                        :readonly="isLoading('update')"
                        :label="'Type of Employment'"
                        :placeholder="'ex. FULL-TIME'"
                        v-model="item.employment_type"
                        :error="hasError(`work_experiences.${index}.employment_type`) ? errors[`work_experiences.${index}.employment_type`][0] : ''"/>
                    <datalist id="employmentType">
                        <option value="FULL-TIME" />
                        <option value="PART-TIME" />
                        <option value="INTERN/OJT" />
                        <option value="PROJECT-BASED/CONTRACTUAL" />
                        <option value="COMMISSION-BASED" />
                    </datalist>
                </div>
            </ap-grid>

            <label class="ap-text-bold ap-form-label"
                :class="{ 'ap-text-danger': hasError(`work_experiences.${index}.job_description`)}">
                Job Description
            </label>

            <textarea
                cols="30"
                rows="3"
                class="ap-textarea ap-textarea-message"
                placeholder="type job description here . . ."
                v-model="item.job_description">
            </textarea>

            <small class="ap-text-bold ap-text-danger"
                v-if="hasError(`work_experiences.${index}.job_description`)">
                <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                {{errors[`work_experiences.${index}.job_description`][0]}}
            </small>
        </div>

        <div class="ap-text-center ap-margin-top">
            <ap-button
                type="button"
                :size="'small'"
                :color="'primary'"
                :outline="true"
                :rounded="true"
                @click="addWork()">
                ADD NEW
            </ap-button>
        </div>
    </div>
</template>

<script>
import { mapGetters } from 'vuex';

import { Toast } from '@/utils';

export default
{
    created()
    {
        this.addWork();
    },

    computed:
    {
        ...mapGetters({
            form: 'appResident/editForm',
            isLoading: 'appResident/isLoading',
        }),

        errors:
        {
            get()
            {
                return this.$parent.$data.errors;
            },

            set(value)
            {
                this.$parent.$data.errors = value;
            },
        },
    },

    methods:
    {
        addWork()
        {
            this.errors = {};

            if (this.validateWorks()) return Toast.error({
                message: 'Form validation. Kindly double check your form.',
            });

            const form = {
                position: '',
                company: '',
                employment_type: '',
                start_date: '',
                end_date: '',
                job_description: '',
            };

            this.form.work_experiences.push(form);
        },

        validateWorks()
        {
            if (this.form.work_experiences.length)
            {
                this.form.work_experiences.forEach((row, index) => {
                    if (!row.position) this.errors[`work_experiences.${index}.position`] = ['Please fill-out this required field.'];
                    if (!row.company) this.errors[`work_experiences.${index}.company`] = ['Please fill-out this required field.'];
                    if (!row.employment_type) this.errors[`work_experiences.${index}.employment_type`] = ['Please fill-out this required field.'];
                });
            }

            return Object.keys(this.errors).length > 0;
        },

        removeWork(index)
        {
            this.form.work_experiences.splice(index, 1);
        },

        initialize()
        {
            if (!this.form.work_experiences.length)
            {
                this.addWork();
            }
            
        },

        hasError(name = null)
        {
            return this.$parent.hasError(name);
        },
    },
};
</script>
