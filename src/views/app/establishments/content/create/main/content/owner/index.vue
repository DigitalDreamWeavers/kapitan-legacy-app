<template>
    <div class="ap-margin-medium-top">
        <p class="ap-text-bold ap-text-primary">
            OWNER INFORMATION
        </p>

        <hr>

        <ap-input
            type="text"
            :required="true"
            :readonly="isLoading('store')"
            :label="'* Complete Name'"
            :placeholder="'ex. JUAN DELA CRUZ'"
            v-model="form.owner_name"
            :error="hasError('owner_name') ? errors.owner_name[0] : ''"/>

        <ap-grid :gutter="'small'"
            class="ap-margin-top">
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                <ap-input
                    type="text"
                    :required="true"
                    :readonly="isLoading('store')"
                    :label="'* Contact No'"
                    :placeholder="'ex. 09XX XXX XXXX / 222 XXXX'"
                    v-model="form.owner_contact_no"
                    :error="hasError('owner_contact_no') ? errors.owner_contact_no[0] : ''"/>
            </div>
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                <ap-input
                    type="text"
                    :readonly="isLoading('store')"
                    :label="'E-mail Address'"
                    :placeholder="'ex. juan.delacruz@gmail.com'"
                    v-model="form.owner_email"
                    :error="hasError('owner_email') ? errors.owner_email[0] : ''"/>
            </div>
        </ap-grid>

        <ap-input
            type="text"
            :readonly="isLoading('store')"
            :label="'Current Address'"
            :placeholder="'ex. #10 Aguinaldo St., East Tapinac, Olongapo City'"
            v-model="form.owner_address"
            :error="hasError('owner_address') ? errors.owner_address[0] : ''"/>

    </div>
</template>

<script>
import { mapGetters } from 'vuex';

export default
{
    computed:
    {
        ...mapGetters({
            isLoading: 'appEstablishment/isLoading',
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
        toggle()
        {
            if (this.form.new_resident)
            {
                this.form.resident.province_id = '';
                this.form.resident.city_id = '';
                this.form.resident.barangay_id = '';
                this.form.resident.first_name = '';
                this.form.resident.middle_name = '';
                this.form.resident.last_name = '';
                this.form.resident.contact_no = '';
            }
            else
            {
                this.form.residentCode = '';
                this.$parent.$data.resident = {};
            }

            this.form.new_resident = !this.form.new_resident;
        },

        hasError(name = null)
        {
            return this.$parent.hasError(name);
        },
    },
};
</script>
