<template>
    <div class="ap-margin-medium-top">
        <p class="ap-text-bold ap-text-primary">
            BARANGAY INFORMATION
        </p>

        <hr>

        <ap-grid
            :gutter="'small'"
            class="ap-margin-top">
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                <ap-input
                    type="number"
                    :readonly="isLoading('store')"
                    :label="'Start Term (Year)'"
                    :placeholder="'ex. 2020'"
                    v-model="form.start_term"
                    :error="hasError('start_term') ? errors.start_term[0] : ''"/>
            </div>
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                <ap-input
                    type="number"
                    :readonly="isLoading('store')"
                    :label="'End Term (Year)'"
                    :placeholder="'ex. 2021'"
                    v-model="form.end_term"
                    :error="hasError('end_term') ? errors.end_term[0] : ''"/>
            </div>
        </ap-grid>

        <ap-input
            class="ap-margin-small-top"
            type="text"
            :readonly="isLoading('store')"
            :label="'Address'"
            :placeholder="'ex. 107 Fendler St. East Tapinac, Olongapo City'"
            v-model="form.address"
            :error="hasError('address') ? errors.address[0] : ''"/>

        <ap-input
            type="text"
            :readonly="isLoading('store')"
            :label="'Contact No.'"
            :placeholder="'ex. 09XXXXXXXXX'"
            v-model="form.contact_no"
            :error="hasError('contact_no') ? errors.contact_no[0] : ''"/>

        
        <div class="ap-margin-top">
            <label class="ap-text-bold ap-form-label"
                :class="{ 'ap-text-danger': hasError('tagline')}">
                Tagline
            </label>
            <textarea
                class="ap-textarea ap-textarea-message"
                :readonly="isLoading('store')"
                :placeholder="'ex. Bawal Ang Tamad Sa Olongapo'"
                cols="20"
                rows="5"
                v-model="form.tagline">
            </textarea>
            <small class="ap-text-bold ap-text-danger"
                v-if="hasError('tagline')">
                <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                {{errors.tagline[0]}}
            </small>
        </div>

    </div>
</template>

<script>
import { mapActions, mapGetters } from 'vuex';

export default
{
    computed:
    {
        ...mapGetters({
            isLoading: 'adminBarangay/isLoading',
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
}
</script>