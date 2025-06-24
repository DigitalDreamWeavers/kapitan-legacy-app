<template>
    <div class="ap-margin-small-top">

        <ap-grid :gutter="'small'">
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <ap-input
                    type="text"
                    :readonly="isLoading('store')"
                    :label="'GSIS/SSS No.'"
                    :placeholder="'ex. GSIS/SSS No.'"
                    v-model="form.gsis_sss_no"
                    :error="hasError('gsis_sss_no') ? errors.gsis_sss_no[0] : ''"/>
            </div>
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <ap-input
                    type="text"
                    :readonly="isLoading('store')"
                    :label="'PhilHealth No.'"
                    :placeholder="'ex. PhilHealth No.'"
                    v-model="form.philhealth_no"
                    :error="hasError('philhealth_no') ? errors.philhealth_no[0] : ''"/>
            </div>
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <ap-input
                    type="text"
                    :readonly="isLoading('store')"
                    :label="'Pagibig No.'"
                    :placeholder="'ex. Pagibig No.'"
                    v-model="form.pagibig_no"
                    :error="hasError('pagibig_no') ? errors.pagibig_no[0] : ''"/>
            </div>
        </ap-grid>

        <ap-grid :gutter="'small'">
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                <ap-input
                    type="text"
                    :readonly="isLoading('store')"
                    :label="'TIN No.'"
                    :placeholder="'ex. TIN No.'"
                    v-model="form.tin_no"
                    :error="hasError('tin_no') ? errors.tin_no[0] : ''"/>
            </div>
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                <ap-input
                    type="text"
                    :readonly="isLoading('store')"
                    :label="'Voters No.'"
                    :placeholder="'ex. Voters No.'"
                    v-model="form.voters_no"
                    :error="hasError('voters_no') ? errors.voters_no[0] : ''"/>
            </div>
        </ap-grid>

        <p class="ap-text-italic">
            Is he/she a barangay employee/staff? Kindly indicate below. If not, leave as blank.
        </p>

        <ap-input
            type="text"
            :readonly="isLoading('store')"
            :label="'Barangay Position'"
            :placeholder="'ex. STAFF'"
            v-model="form.barangay_position"
            :error="hasError('barangay_position') ? errors.barangay_position[0] : ''"/>
        
        <ap-grid :gutter="'small'">
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                <ap-input
                    type="date"
                    :readonly="isLoading('store')"
                    :label="'Start Date'"
                    v-model="form.barangay_start_date"
                    :error="hasError('barangay_start_date') ? errors.barangay_start_date[0] : ''"/>
            </div>
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                <ap-input
                    type="date"
                    :readonly="isLoading('store')"
                    :label="'End Date'"
                    v-model="form.barangay_end_date"
                    :error="hasError('barangay_end_date') ? errors.barangay_end_date[0] : ''"/>
            </div>
        </ap-grid>
    </div>
</template>

<script>
import { mapGetters } from 'vuex';

export default
{
    computed:
    {
        ...mapGetters({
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

        form()
        {
            return this.$parent.$data.form;
        },
    },

    methods:
    {
        hasError(name = null)
        {
            return this.$parent.hasError(name);
        },
    },
};
</script>
