<template>
    <div class="ap-margin-top">

        <div v-if="!isBarangay">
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
        </div>

        <div v-else>

            <ap-grid
                :gutter="'small'">
                <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                    <ap-input
                        type="text"
                        :disabled="true"
                        :label="'* Province'"
                        :value="province.name"
                        :error="hasError('province_id') ? errors.province_id[0] : ''"/>
                </div>
                <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                    <ap-input
                        type="text"
                        :disabled="true"
                        :label="'* City'"
                        :value="city.name"
                        :error="hasError('city_id') ? errors.city_id[0] : ''"/>
                </div>
                <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                    <ap-input
                        type="text"
                        :disabled="true"
                        :label="'* Barangay'"
                        :value="barangay.name"
                        :error="hasError('barangay_id') ? errors.barangay_id[0] : ''"/>
                </div>
                
                
            </ap-grid>
        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

export default
{
    created()
    {
        this.loadProvinces();
    },

    computed:
    {
        ...mapGetters({
            accessUser: 'auth/accessUser',
            provinces: 'appEstablishment/provinces',
            cities: 'appEstablishment/cities',
            barangays: 'appEstablishment/barangays',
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

        province()
        {
            return this.$parent.$data.province;
        },

        city()
        {
            return this.$parent.$data.city;
        },

        barangay()
        {
            return this.$parent.$data.barangay;
        },
        
        isBarangay()
        {
            return this.accessUser.account_type.id == 2;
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
