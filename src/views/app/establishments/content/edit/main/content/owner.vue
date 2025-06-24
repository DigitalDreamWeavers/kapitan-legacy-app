<template>
    <div class="ap-margin-medium-top">
        <p class="ap-text-bold ap-text-primary">
            OWNER INFORMATION
        </p>

        <hr>

        <ap-input
            v-if="!isLoading('edit')"
            type="text"
            :required="true"
            :readonly="isLoading('update')"
            :label="'* Complete Name'"
            :placeholder="'ex. JUAN DELA CRUZ'"
            v-model="form.owner_name"
            :error="hasError('owner_name') ? errors.owner_name[0] : ''"/>

        <div v-else>
            <label class="ap-form-label ap-text-bold">
                * Complete Name
            </label>
            <ap-placeholder
                :size="'medium'"/>
        </div>

        <ap-grid :gutter="'small'"
            class="ap-margin-top">
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                <ap-input
                    v-if="!isLoading('edit')"
                    type="text"
                    :required="true"
                    :readonly="isLoading('update')"
                    :label="'* Contact Info'"
                    :placeholder="'ex. 09XX XXX XXXX / 222 XXXX'"
                    v-model="form.owner_contact_no"
                    :error="hasError('owner_contact_no') ? errors.owner_contact_no[0] : ''"/>
                <div v-else>
                    <label class="ap-form-label ap-text-bold">
                        * Contact Info
                    </label>
                    <ap-placeholder
                        :size="'medium'"/>
                </div>
            </div>
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                <ap-input
                    v-if="!isLoading('edit')"
                    type="text"
                    :readonly="isLoading('update')"
                    :label="'Primary E-mail'"
                    :placeholder="'ex. juan.delacruz@gmail.com'"
                    v-model="form.owner_email"
                    :error="hasError('owner_email') ? errors.owner_email[0] : ''"/>
                <div v-else>
                    <label class="ap-form-label ap-text-bold">
                        Primary E-mail
                    </label>
                    <ap-placeholder
                        :size="'medium'"/>
                </div>
            </div>
        </ap-grid>

        <ap-input
            v-if="!isLoading('edit')"
            type="text"
            :readonly="isLoading('update')"
            :label="'Current Address'"
            :placeholder="'ex. #10 Aguinaldo St., East Tapinac, Olongapo City'"
            v-model="form.owner_address"
            :error="hasError('owner_address') ? errors.owner_address[0] : ''"/>
        <div v-else>
            <label class="ap-form-label ap-text-bold">
                Current Address
            </label>
            <ap-placeholder
                :size="'medium'"/>
        </div>

    </div>
</template>

<script>
import { mapGetters } from 'vuex';

export default
{
    computed:
    {
        ...mapGetters({
            form: 'appEstablishment/editForm',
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
