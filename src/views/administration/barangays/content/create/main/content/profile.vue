<template>
    <div class="ap-margin-small-top">
        <p class="ap-text-bold ap-margin-remove ap-text-primary">
            BARANGAY REGISTRATION
        </p>

        <hr>

        <ap-grid
            :gutter="'small'"
            class="ap-margin-top">
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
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
                        @change="onSelectProvince">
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

            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                <div class="ap-margin"
                    v-if="form.province_id">
                    <label class="ap-form-label ap-text-bold">
                        * City
                    </label>
                    <select class="ap-select"
                        v-if="!isLoading('cities')"
                        v-model="form.city_id"
                        :required="true"
                        @change="onSelectCity">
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
        </ap-grid>

        <div class="ap-margin-small-top"
            v-if="form.city_id">
            <label class="ap-form-label ap-text-bold">
                * Barangay
            </label>
            <select class="ap-select"
                v-if="!isLoading('barangays')"
                :required="true"
                v-model="form.barangay_id"
                @change="onSelectBarangay">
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
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

export default
{
    data()
    {
        return {
            province: {},
            city: {},
            barangay: {},
        };
    },

    created()
    {
        this.loadProvinces();
    },

    computed:
    {
        ...mapGetters({
            provinces: 'adminBarangay/provinces',
            cities: 'adminBarangay/cities',
            barangays: 'adminBarangay/barangays',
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

        hasProvince()
        {
            return Object.keys(this.province).length > 0;
        },

        hasCity()
        {
            return Object.keys(this.city).length > 0;
        },

        hasBarangay()
        {
            return Object.keys(this.barangay).length > 0;
        },
        
    },

    methods:
    {
        ...mapActions({
            loadPrerequisite: 'adminBarangay/loadPrerequisite'
        }),

        async loadProvinces()
        {
            this.loadPrerequisite({
                url: `/administration/barangay/provinces`,
                action: 'provinces'
            });

            this.form.city_id = '';
            this.form.barangay_id = '';
        },

        async loadCities()
        {
            this.loadPrerequisite({
                url: `/administration/barangay/cities?filter[provCode]=${this.form.province_id}`,
                action: 'cities'
            });

            this.form.barangay_id = '';
        },

        async loadBarangays()
        {
            this.loadPrerequisite({
                url: `/administration/barangay/barangays?filter[cityCode]=${this.form.city_id}`,
                action: 'barangays'
            });
        },

        onSelectProvince(event)
        {
            this.form.city_id = '';
            this.form.barangay_id = '';
            this.form.city_name = '';
            this.form.barangay_name = '';

            let value = event.target.value;

            let province = this.provinces.find(row => row.prov_code == value);

            this.form.province_name = province.name;

            this.loadCities();
        },

        onSelectCity(event)
        {
            this.form.barangay_id = '';
            this.form.barangay_name = '';

            let value = event.target.value;

            let city = this.cities.find(row => row.city_code == value);

            this.form.city_name = city.name;

            this.loadBarangays();
        },

        onSelectBarangay(event)
        {
            let value = event.target.value;

            let barangay = this.barangays.find(row => row.id == value);

            this.form.barangay_name = barangay.name;
        },

        hasError(name = null)
        {
            return this.$parent.hasError(name);
        },
    },
};
</script>
