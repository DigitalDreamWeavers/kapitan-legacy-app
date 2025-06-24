<template>
    <div class="ap-margin-top">
        <p class="ap-text-bold ap-text-primary">
            PERSONAL INFORMATION
        </p>

        <hr>

        <ap-grid :gutter="'small'"
            class="ap-margin-top">
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <ap-input
                    v-if="!isLoading('edit')"
                    type="text"
                    :required="true"
                    :readonly="isLoading('update')"
                    :label="'* First Name'"
                    :placeholder="'ex. JUAN'"
                    v-model="form.first_name"
                    :error="hasError('first_name') ? errors.first_name[0] : ''"/>
                <div v-else>
                    <label class="ap-form-label ap-text-bold">
                        * First Name
                    </label>
                    <ap-placeholder
                        :size="'medium'"/>
                </div>
            </div>
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <ap-input
                    v-if="!isLoading('edit')"
                    type="text"
                    :readonly="isLoading('update')"
                    :label="'Middle Name'"
                    :placeholder="'ex. SANTIAGO'"
                    v-model="form.middle_name"
                    :error="hasError('middle_name') ? errors.middle_name[0] : ''"/>
                <div v-else>
                    <label class="ap-form-label ap-text-bold">
                        Middle Name
                    </label>
                    <ap-placeholder
                        :size="'medium'"/>
                </div>
            </div>
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <ap-input
                    v-if="!isLoading('edit')"
                    type="text"
                    :required="true"
                    :readonly="isLoading('update')"
                    :label="'* Last Name'"
                    :placeholder="'ex. DELA CRUZ SR.'"
                    v-model="form.last_name"
                    :error="hasError('last_name') ? errors.last_name[0] : ''"/>
                <div v-else>
                    <label class="ap-form-label ap-text-bold">
                        * Last Name
                    </label>
                    <ap-placeholder
                        :size="'medium'"/>
                </div>
            </div>
        </ap-grid>

        <ap-grid :gutter="'small'">
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <div class="ap-margin">
                    <label class="ap-text-bold ap-form-label"
                        :class="{ 'ap-text-danger': hasError('gender')}">
                        * Gender
                    </label>

                    <select
                        v-if="!isLoading('edit')"
                        class="ap-select"
                        :required="true"
                        v-model="form.gender"
                        :readonly="isLoading('update')">
                        <option :value="''" disabled>-- select position --</option>
                        <option :value="1">MALE</option>
                        <option :value="2">FEMALE</option>
                    </select>
                    <ap-placeholder
                        v-else
                        :size="'medium'"/>

                    <small class="ap-text-bold ap-text-danger"
                        v-if="hasError('gender')">
                        <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                        {{errors.gender[0]}}
                    </small>
                </div>
            </div>
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <ap-input
                    v-if="!isLoading('edit')"
                    type="date"
                    :required="true"
                    :readonly="isLoading('update')"
                    :label="'* Date of Birth'"
                    :placeholder="'ex. Olongapo City'"
                    v-model="form.date_of_birth"
                    :error="hasError('date_of_birth') ? errors.date_of_birth[0] : ''"/>
                <div v-else>
                    <label class="ap-form-label ap-text-bold">
                        * Date of Birth
                    </label>
                    <ap-placeholder
                        :size="'medium'"/>
                </div>
            </div>
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <ap-input
                    v-if="!isLoading('edit')"
                    type="text"
                    :readonly="isLoading('update')"
                    :label="'Place of Birth'"
                    :placeholder="'ex. OLONGAPO CITY'"
                    v-model="form.place_of_birth"
                    :error="hasError('place_of_birth') ? errors.place_of_birth[0] : ''"/>
                <div v-else>
                    <label class="ap-form-label ap-text-bold">
                        Place of Birth
                    </label>
                    <ap-placeholder
                        :size="'medium'"/>
                </div>
            </div>
        </ap-grid>

        <ap-grid :gutter="'small'">
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <div class="ap-margin">
                    <label class="ap-text-bold ap-form-label"
                        :class="{ 'ap-text-danger': hasError('civil_status')}">
                        Civil Status
                    </label>

                    <select
                        v-if="!isLoading('edit')"
                        class="ap-select"
                        v-model="form.civil_status"
                        :readonly="isLoading('update')">
                        <option :value="''" disabled>-- select status --</option>
                        <option :value="1">SINGLE</option>
                        <option :value="2">MARRIED</option>
                        <option :value="3">DIVORCED</option>
                        <option :value="4">SEPARATED</option>
                        <option :value="5">WIDOWED</option>
                        <option :value="6">OTHER</option>
                    </select>
                    <ap-placeholder
                        v-else
                        :size="'medium'"/>

                    <small class="ap-text-bold ap-text-danger"
                        v-if="hasError('civil_status')">
                        <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                        {{errors.civil_status[0]}}
                    </small>
                </div>
            </div>
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <ap-input
                    v-if="!isLoading('edit')"
                    type="text"
                    :required="true"
                    :readonly="isLoading('update')"
                    :label="'* Contact No.'"
                    :placeholder="'ex. 09XX XXXX XXXX'"
                    v-model="form.contact_no"
                    :error="hasError('contact_no') ? errors.contact_no[0] : ''"/>
                <div v-else>
                    <label class="ap-form-label ap-text-bold">
                        * Contact No.
                    </label>
                    <ap-placeholder
                        :size="'medium'"/>
                </div>
            </div>
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <ap-input
                    v-if="!isLoading('edit')"
                    type="text"
                    :readonly="isLoading('update')"
                    :label="'E-mail'"
                    :placeholder="'ex. juan.delacruz@email.com'"
                    v-model="form.email"
                    :error="hasError('email') ? errors.email[0] : ''"/>
                <div v-else>
                    <label class="ap-form-label ap-text-bold">
                        E-mail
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
                    :label="'House Number'"
                    :placeholder="'ex. #107'"
                    v-model="form.house_number"
                    :error="hasError('house_number') ? errors.house_number[0] : ''"/>
                <div v-else>
                    <label class="ap-form-label ap-text-bold">
                        House Number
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
        };
    },

    created()
    {
        this.loadPuroks();

        this.loadStreets();
    },

    computed:
    {
        ...mapGetters({
            accessUser: 'auth/accessUser',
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
        async loadPuroks()
        {
            this.puroksLoading = true;

            const response = await Http.get(`/resident/barangay/${this.accessUser.barangay_profile.slug.code}/puroks`);

            this.puroksLoading = false;

            if (response.status == 200)
            {
                this.puroks = response.data.data;
            }
        },

        async loadStreets()
        {
            this.streetsLoading = true;

            const response = await Http.get(`/resident/barangay/${this.accessUser.barangay_profile.slug.code}/streets`);

            this.streetsLoading = false;

            if (response.status == 200)
            {
                this.streets = response.data.data;
            }
        },

        hasError(name = null)
        {
            return this.$parent.hasError(name);
        },
    },
};
</script>
