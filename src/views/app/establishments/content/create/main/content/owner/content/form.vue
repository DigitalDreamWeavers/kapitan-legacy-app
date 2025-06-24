<template>
    <div class="ap-animate ap-animate-fade-in ap-margin-top">

        <ap-grid
            :gutter="'small'"
            class="ap-margin-top">
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <div class="ap-margin">
                    <label class="ap-text-bold ap-form-label"
                        :class="{ 'ap-text-danger': hasError('province_id')}">
                        * Province
                    </label>

                    <select class="ap-select"
                        v-if="!isLoading('provinces')"
                        v-model="form.province_id"
                        :readonly="isLoading('store')"
                        :required="true"
                        @change="onSelectProvince()">
                        <option :value="''" disabled>-- select province --</option>
                        <option v-for="(item, index) in provinces"
                            :key="index"
                            :value="item.prov_code">
                            {{item.name}}
                        </option>
                    </select>
                    <ap-placeholder
                        v-else
                        :size="'medium'" />

                    <small class="ap-text-bold ap-text-danger"
                        v-if="hasError('province_id')">
                        <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                        {{errors.province_id[0]}}
                    </small>
                </div>
            </div>

            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <div class="ap-margin"
                    v-if="form.province_id">
                    <label class="ap-form-label ap-text-bold">
                        * City
                    </label>
                    <select class="ap-select"
                        v-if="!isLoading('cities')"
                        v-model="form.city_id"
                        :required="true"
                        @change="onSelectCity()">
                        <option value="" selected disabled>-- select city --</option>
                        <option
                            v-for="(item, index) in cities"
                            :key="index"
                            :value="item.city_code">
                            {{item.name}}
                        </option>
                    </select>
                    <ap-placeholder v-else
                        :size="'medium'"/>

                    <small class="ap-text-bold ap-text-danger"
                        v-if="hasError('city_id')">
                        <i class="fas fa-exclamation-triangle"></i>
                        {{errors.city_id[0]}}
                    </small>
                </div>
                <ap-input
                    v-else
                    :label="'* City'"
                    :value="'Select a province first...'"
                    :disabled="true" />
            </div>
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <div
                    v-if="form.city_id">
                    <label class="ap-form-label ap-text-bold">
                        * Barangay
                    </label>
                    <select class="ap-select"
                        v-if="!isLoading('barangays')"
                        :required="true"
                        v-model="form.barangay_id">
                        <option value="" selected disabled>-- select barangay --</option>
                        <option
                            v-for="(item, index) in barangays"
                            :key="index"
                            :value="item.id">
                            {{item.name}}
                        </option>
                    </select>
                    <ap-placeholder v-else
                        :size="'medium'"/>

                    <small class="ap-text-bold ap-text-danger"
                        v-if="hasError('barangay_id')">
                        <i class="fas fa-exclamation-triangle"></i>
                        {{errors.barangay_id[0]}}
                    </small>
                </div>
                <ap-input
                    v-else
                    :label="'* Barangay'"
                    :value="'Select a city first...'"
                    :disabled="true" />
            </div>
        </ap-grid>

        <ap-grid :gutter="'small'"
            class="ap-margin-top">
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <ap-input
                    type="text"
                    :required="true"
                    :readonly="isLoading('store')"
                    :label="'* First Name'"
                    :placeholder="'ex. JUAN'"
                    v-model="form.first_name"
                    :error="hasError('first_name') ? errors.first_name[0] : ''"/>
            </div>
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <ap-input
                    type="text"
                    :readonly="isLoading('store')"
                    :label="'Middle Name'"
                    :placeholder="'ex. SANTIAGO'"
                    v-model="form.middle_name"
                    :error="hasError('middle_name') ? errors.middle_name[0] : ''"/>
            </div>
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <ap-input
                    type="text"
                    :required="true"
                    :readonly="isLoading('store')"
                    :label="'* Last Name'"
                    :placeholder="'ex. DELA CRUZ SR.'"
                    v-model="form.last_name"
                    :error="hasError('last_name') ? errors.last_name[0] : ''"/>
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
                        class="ap-select"
                        :required="true"
                        v-model="form.gender"
                        :readonly="isLoading('store')">
                        <option :value="''" disabled>-- select position --</option>
                        <option :value="1">MALE</option>
                        <option :value="2">FEMALE</option>
                    </select>

                    <small class="ap-text-bold ap-text-danger"
                        v-if="hasError('gender')">
                        <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                        {{errors.gender[0]}}
                    </small>
                </div>
            </div>
            <div class="ap-width-1-1@s ap-width-2-3@m ap-width-2-3@l">
                <ap-input
                    type="text"
                    :required="true"
                    :readonly="isLoading('store')"
                    :label="'* Current Address'"
                    :placeholder="'ex. #10 Aguinaldo St., East Tapinac, Olongapo City'"
                    v-model="form.address"
                    :error="hasError('address') ? errors.address[0] : ''"/>
            </div>
        </ap-grid>

        <ap-grid :gutter="'small'"
            class="ap-margin-top">
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <ap-input
                    type="date"
                    :required="true"
                    :readonly="isLoading('store')"
                    :label="'* Date of Birth'"
                    :placeholder="'ex. Olongapo City'"
                    v-model="form.date_of_birth"
                    :error="hasError('date_of_birth') ? errors.date_of_birth[0] : ''"/>
            </div>
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <ap-input
                    type="text"
                    :readonly="isLoading('store')"
                    :label="'* Place of Birth'"
                    :placeholder="'ex. OLONGAPO CITY'"
                    v-model="form.place_of_birth"
                    :error="hasError('place_of_birth') ? errors.place_of_birth[0] : ''"/>
            </div>
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <div class="ap-margin">
                    <label class="ap-text-bold ap-form-label"
                        :class="{ 'ap-text-danger': hasError('civil_status')}">
                        * Civil Status
                    </label>

                    <select
                        class="ap-select"
                        :required="true"
                        v-model="form.civil_status"
                        :readonly="isLoading('store')">
                        <option :value="''" disabled>-- select status --</option>
                        <option :value="1">SINGLE</option>
                        <option :value="2">MARRIED</option>
                        <option :value="3">DIVORCED</option>
                        <option :value="4">SEPARATED</option>
                        <option :value="5">WIDOWED</option>
                        <option :value="6">OTHER</option>
                    </select>

                    <small class="ap-text-bold ap-text-danger"
                        v-if="hasError('civil_status')">
                        <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                        {{errors.civil_status[0]}}
                    </small>
                </div>
            </div>
        </ap-grid>

        <ap-grid :gutter="'small'">
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                <ap-input
                    type="text"
                    :required="true"
                    :readonly="isLoading('store')"
                    :label="'* Contact No.'"
                    :placeholder="'ex. 09XX XXXX XXXX'"
                    v-model="form.contact_no"
                    :error="hasError('contact_no') ? errors.contact_no[0] : ''"/>
            </div>
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                <ap-input
                    type="text"
                    :readonly="isLoading('store')"
                    :label="'E-mail'"
                    :placeholder="'ex. juan.delacruz@email.com'"
                    v-model="form.email"
                    :error="hasError('email') ? errors.email[0] : ''"/>
            </div>
        </ap-grid>

    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

export default
{
    computed:
    {
        ...mapGetters({
            provinces: 'appEstablishment/provinces',
            cities: 'appEstablishment/cities',
            barangays: 'appEstablishment/barangays',
            isLoading: 'appEstablishment/isLoading',
        }),

        errors:
        {
            get()
            {
                return this.$parent.$parent.$data.errors;
            },

            set(value)
            {
                this.$parent.$parent.$data.errors = value;
            },
        },

        form()
        {
            return this.$parent.$parent.$data.form.resident;
        },
    },

    methods:
    {
        ...mapActions({
            loadPrerequisite: 'appEstablishment/loadPrerequisite'
        }),

        async loadProvinces()
        {
            this.loadPrerequisite({
                url: `/establishment/provinces`,
                action: 'provinces'
            });

            this.form.city_id = '';
            this.form.barangay_id = '';
        },

        async loadCities()
        {
            this.loadPrerequisite({
                url: `/establishment/cities?filter[provCode]=${this.form.province_id}`,
                action: 'cities'
            });

            this.form.barangay_id = '';
        },

        async loadBarangays()
        {
            this.loadPrerequisite({
                url: `/establishment/barangays?filter[cityCode]=${this.form.city_id}`,
                action: 'barangays'
            });
        },

        onSelectProvince()
        {
            this.loadCities();

            this.form.city_id = '';
            this.form.barangay_id = '';
        },

        onSelectCity()
        {
            this.loadBarangays();

            this.form.barangay_id = '';
        },

        hasError(name = null)
        {
            return this.$parent.hasError(name);
        },
    },
};
</script>
