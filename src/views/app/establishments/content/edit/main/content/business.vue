<template>
    <div class="ap-margin-medium-top">
        <p class="ap-text-bold ap-text-primary">
            BUSINESS INFORMATION
        </p>

        <hr>

        <ap-grid :gutter="'small'"
            class="ap-margin-top">
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                <ap-input
                    v-if="!isLoading('edit')"
                    type="text"
                    :required="true"
                    :readonly="isLoading('update')"
                    :label="'* Business Name'"
                    :placeholder="'ex. JUAN SARI-SARI STORE'"
                    v-model="form.name"
                    :error="hasError('name') ? errors.name[0] : ''"/>
                <div v-else>
                    <label class="ap-form-label ap-text-bold">
                        * Business Name
                    </label>
                    <ap-placeholder
                        :size="'medium'"/>
                </div>
            </div>
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                <div class="ap-margin">
                    <label class="ap-text-bold ap-form-label"
                        :class="{ 'ap-text-danger': hasError('barangay_business_type_id')}">
                        Business Type
                    </label>

                    <select
                        v-if="!isLoading('edit') && !businessTypesLoading"
                        class="ap-select"
                        v-model="form.barangay_business_type_id"
                        :readonly="isLoading('store')">
                        <option :value="''" disabled>-- select business type --</option>
                        <option
                            v-for="(businessType, index) in businessTypes"
                            :key="index"
                            :value="businessType.id">
                            {{businessType.name}}
                        </option>
                    </select>
                    <ap-placeholder
                        v-else
                        :size="'medium'" />

                    <small class="ap-text-bold ap-text-danger"
                        v-if="hasError('barangay_business_type_id')">
                        <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                        {{errors.barangay_business_type_id[0]}}
                    </small>
                </div>
            </div>
        </ap-grid>

        <ap-grid :gutter="'small'"
            class="ap-margin-top">
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                <ap-input
                    v-if="!isLoading('edit')"
                    type="text"
                    :required="true"
                    :readonly="isLoading('update')"
                    :label="'* Contact Info'"
                    :placeholder="'ex. 09XX XXX XXXX / 224 XXXX'"
                    v-model="form.contact_no"
                    :error="hasError('contact_no') ? errors.contact_no[0] : ''"/>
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
                    v-model="form.email"
                    :error="hasError('email') ? errors.email[0] : ''"/>
                <div v-else>
                    <label class="ap-form-label ap-text-bold">
                        Primary E-mail
                    </label>
                    <ap-placeholder
                        :size="'medium'"/>
                </div>
            </div>
        </ap-grid>

        <p class="ap-text-bold ap-text-italic">
            CURRENT ADDRESS
        </p>

        <ap-grid :gutter="'small'"
            class="ap-margin-top">
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <ap-input
                    v-if="!isLoading('edit')"
                    type="text"
                    :readonly="isLoading('update')"
                    :label="'Address Number'"
                    :placeholder="'ex. #107'"
                    v-model="form.house_number"
                    :error="hasError('house_number') ? errors.house_number[0] : ''"/>
                <div v-else>
                    <label class="ap-form-label ap-text-bold">
                        Address Number
                    </label>
                    <ap-placeholder
                        :size="'medium'"/>
                </div>
            </div>
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <div class="ap-margin">
                    <label class="ap-text-bold ap-form-label"
                        :class="{ 'ap-text-danger': hasError('barangay_purok_id')}">
                        Purok/Sitio
                    </label>

                    <select
                        v-if="!isLoading('edit') && !puroksLoading"
                        class="ap-select"
                        v-model="form.barangay_purok_id"
                        :readonly="isLoading('update')">
                        <option :value="''">-- select purok --</option>
                        <option
                            v-for="(purok, index) in puroks"
                            :key="index"
                            :value="purok.id">
                            {{purok.name}}
                        </option>
                    </select>
                    <ap-placeholder
                        v-else
                        :size="'medium'" />

                    <small class="ap-text-bold ap-text-danger"
                        v-if="hasError('barangay_purok_id')">
                        <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                        {{errors.barangay_purok_id[0]}}
                    </small>
                </div>
            </div>
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <div class="ap-margin">
                    <label class="ap-text-bold ap-form-label"
                        :class="{ 'ap-text-danger': hasError('barangay_street_id')}">
                        Street
                    </label>

                    <select
                        v-if="!isLoading('edit') && !streetsLoading"
                        class="ap-select"
                        v-model="form.barangay_street_id"
                        :readonly="isLoading('update')">
                        <option :value="''">-- select street --</option>
                        <option
                            v-for="(street, index) in streets"
                            :key="index"
                            :value="street.id">
                            {{street.name}}
                        </option>
                    </select>
                    <ap-placeholder
                        v-else
                        :size="'medium'" />

                    <small class="ap-text-bold ap-text-danger"
                        v-if="hasError('barangay_street_id')">
                        <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                        {{errors.barangay_street_id[0]}}
                    </small>
                </div>
            </div>
        </ap-grid>

    </div>
</template>

<script>
import { mapGetters } from 'vuex';

import Http from '@/services';

export default
{
    data()
    {
        return {
            puroks: [],
            puroksLoading: false,

            streets: [],
            streetsLoading: false,

            businessTypes: [],
            businessTypesLoading: false,
        };
    },

    created()
    {
        this.loadPuroks();

        this.loadStreets();

        this.loadBusinessTypes();
    },

    computed:
    {
        ...mapGetters({
            accessUser: 'auth/accessUser',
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
        async loadPuroks()
        {
            this.puroksLoading = true;

            const response = await Http.get(`/establishment/barangay/${this.accessUser.barangay_profile.slug.code}/puroks`);

            this.puroksLoading = false;

            if (response.status == 200)
            {
                this.puroks = response.data.data;
            }
        },

        async loadStreets()
        {
            this.streetsLoading = true;

            const response = await Http.get(`/establishment/barangay/${this.accessUser.barangay_profile.slug.code}/streets`);

            this.streetsLoading = false;

            if (response.status == 200)
            {
                this.streets = response.data.data;
            }
        },

        async loadBusinessTypes()
        {
            this.businessTypesLoading = true;

            const response = await Http.get(`/establishment/barangay/${this.accessUser.barangay_profile.slug.code}/business-types`);

            this.businessTypesLoading = false;

            if (response.status == 200)
            {
                this.businessTypes = response.data.data;
            }
        },

        hasError(name = null)
        {
            return this.$parent.hasError(name);
        },
    },
};
</script>
