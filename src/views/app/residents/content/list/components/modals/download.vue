<template>
    <ap-modal
        :isOpen.sync="$parent.$data.downloadModal"
        :isCenter="true">

        <ap-modal-body>
            <ap-modal-title>
                Download Residents Report
            </ap-modal-title>

            <hr class="ap-margin-small-top">

            <div class="ap-margin-top">
                
                <form class="ap-form-stacked ap-margin-top"
                    @submit.prevent="submit()">
                    <fieldset class="ap-fieldset">

                        <ap-grid :gutter="'small'">
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <ap-input
                                    type="date"
                                    :required="true"
                                    :label="'Date Registered (From)'"
                                    v-model="form.from" />
                            </div>
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <ap-input
                                    type="date"
                                    :required="true"
                                    :label="'Date Registered (To)'"
                                    v-model="form.to" />
                            </div>
                        </ap-grid>

                        <ap-grid :gutter="'small'">
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <div>
                                    <label class="ap-text-bold ap-form-label"
                                        :class="{ 'ap-text-danger': hasError('barangay_purok_id')}">
                                        Purok/Sitio
                                    </label>
                                    <select
                                        v-if="!puroksLoading"
                                        class="ap-select"
                                        v-model="form.barangay_purok_id"
                                        :readonly="submitLoading">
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
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <div>
                                    <label class="ap-text-bold ap-form-label"
                                        :class="{ 'ap-text-danger': hasError('barangay_street_id')}">
                                        Street
                                    </label>

                                    <select
                                        v-if="!streetsLoading"
                                        class="ap-select"
                                        v-model="form.barangay_street_id"
                                        :readonly="submitLoading">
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

                        <ap-grid :gutter="'small'">
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <div>
                                    <label class="ap-text-bold ap-form-label"
                                        :class="{ 'ap-text-danger': hasError('gender')}">
                                        Gender
                                    </label>

                                    <select
                                        class="ap-select"
                                        v-model="form.gender"
                                        :readonly="submitLoading">
                                        <option :value="''">-- select gender --</option>
                                        <option value="1">MALE</option>
                                        <option value="2">FEMALE</option>
                                    </select>
                                </div>
                            </div>
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <div>
                                    <label class="ap-text-bold ap-form-label"
                                        :class="{ 'ap-text-danger': hasError('gender')}">
                                        Civil Status
                                    </label>

                                    <select
                                        class="ap-select"
                                        v-model="form.civil_status"
                                        :readonly="submitLoading">
                                        <option :value="''">-- select status --</option>
                                        <option value="1">SINGLE</option>
                                        <option value="2">MARRIED</option>
                                        <option value="3">DIVORCE</option>
                                        <option value="4">SEPARATED</option>
                                        <option value="5">WIDOWED</option>
                                        <option value="6">OTHERS</option>
                                    </select>
                                </div>
                            </div>
                        </ap-grid>

                        <div class="ap-margin-top">
                            <label class="ap-form-label ap-text-bold">
                                Head of household?
                            </label>

                            <div class="ap-inline ap-margin-small-top">
                                <label for="is-household-yes">
                                    <input class="ap-checkbox" id="is-household-yes" type="radio"
                                        :value="1"
                                        v-model="form.is_household">
                                    <span class="ap-margin-small-left">
                                        Yes
                                    </span>
                                </label>
                            </div>
                            <div class="ap-inline ap-margin-small-top ap-margin-left">
                                <label for="is-household-no">
                                    <input class="ap-checkbox" id="is-household-no" type="radio"
                                        :value="0"
                                        v-model="form.is_household">
                                    <span class="ap-margin-small-left">
                                        No
                                    </span>
                                </label>
                            </div>
                        </div>
                        
                        <div class="ap-margin-small-top">
                            <small class="ap-text-bold ap-text-italic">
                                Available fields:
                            </small>

                            <select class="ap-select"
                                v-if="!availableFieldsLoading"
                                @change="onSelectField">
                                <option
                                    v-for="(field, index) in availableFields"
                                    :key="index"
                                    :value="field.value">
                                    {{field.name}}
                                </option>
                            </select>
                            <ap-placeholder
                                v-else
                                :size="'medium'" />

                            <small class="ap-text-bold ap-text-danger ap-text-italic"
                                v-if="hasError('fields')">
                                <i class="fa fa-exclamation-triangle ap-margin-xsmall-right"></i> {{errors.fields[0]}}
                            </small>

                            <div class="ap-margin-top"
                                v-if="!availableFieldsLoading">
                                <small class="ap-text-italic">
                                    Selected fields:
                                </small>
                                <div class="ap-margin-small-top">
                                    <div v-for="(value, index) in form.fields"
                                        :key="index"
                                        class="ap-margin-xsmall-top">
                                        <p class="ap-margin-remove ap-text-bold">
                                            {{displayField(value)}}
                                            <a class="ap-link-reset ap-point ap-text-danger ap-margin-small-left"
                                                @click="onRemoveField(index)">
                                                <i class="lni lni-trash"></i>
                                            </a>
                                        </p>
                                    </div>
                                    
                                </div>
                            </div>

                        </div>
                    </fieldset>
                    
                    <div class="ap-margin ap-text-right">
                        <ap-button
                            v-if="!submitLoading"
                            type="button"
                            class="ap-margin-small-right"
                            :rounded="true"
                            @click="closeModal()">
                            Cancel
                        </ap-button>
                        <ap-button
                            type="submit"
                            :rounded="true"
                            :color="'primary'"
                            :loading="submitLoading">
                            Submit
                        </ap-button>
                    </div>
                </form>
            </div>
        </ap-modal-body>
    </ap-modal>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import Http from '@/services';

import { Form, Toast, Dater } from '@/utils';

export default
{
    data()
    {
        return {
            errors: {},

            submitLoading: false,

            form:
            {
                from: '',
                to: '',
                barangay_purok_id: '',
                barangay_street_id: '',
                gender: '',
                civil_status: '',
                is_household: '',
                fields: [
                    'date_registered',
                    'full_name',
                ],
            },

            puroks: [],
            puroksLoading: false,

            streets: [],
            streetsLoading: false,

            availableFields: [
                {
                    name: 'DATE REGISTERED',
                    value: 'date_registered'
                },
                {
                    name: 'FULL NAME',
                    value: 'full_name'
                },
            ],
            availableFieldsLoading: false,
        };
    },

    created()
    {
        this.initialize();

        this.loadPuroks();

        this.loadStreets();

        this.loadReportFieldOptions();
    },

    computed:
    {
        ...mapGetters({
            resident: 'appResident/selected',
            isLoading: 'appResident/isLoading',
            accessUser: 'auth/accessUser'
        }),

        isBarangay()
        {
            return this.accessUser.account_type.id == 2;
        },

        barangay()
        {
            return this.accessUser.barangay_profile;
        },
    },

    methods:
    {
        async submit()
        {
            this.errors = {};

            let url = '/residents/download';
                url += this.form.barangay_purok_id
                    ? `${this.checkUrlQuery(url)}filter[purokId]=${this.form.barangay_purok_id}`
                    : '';
                url += this.form.barangay_street_id
                    ? `${this.checkUrlQuery(url)}filter[streetId]=${this.form.barangay_street_id}`
                    : '';
                url += this.form.gender
                    ? `${this.checkUrlQuery(url)}filter[gender]=${this.form.gender}`
                    : '';
                url += this.form.civil_status
                    ? `${this.checkUrlQuery(url)}filter[civilStatus]=${this.form.civil_status}`
                    : '';
                url += this.form.is_household
                    ? `${this.checkUrlQuery(url)}filter[isHousehold]=${this.form.is_household}`
                    : '';
                url += `${this.checkUrlQuery(url)}range[dateRegistered]=${this.form.from},${this.form.to}`;
                    
                url += `${this.checkUrlQuery(url)}fields=${this.form.fields.join(',')}`;

            this.submitLoading = true;
            
            const response = await Http.get(url);

            this.submitLoading = false;

            if (response.status === 200)
            {
                Toast.success({
                    message: 'Report has been downloaded.',
                });

                window.open(response.data.path);

                this.closeModal();
            }
            else if (response.status === 422)
            {
                this.errors = response.data.errors;
                
                Toast.error({
                    message: 'Kindly double check your form.',
                });
            }
            else if (response.status === 403)
            {
                let message = 'Sorry, you cannot perform this action.';

                Toast.error({
                    message: response.data.error.description
                        ? response.data.error.description
                        : message,
                });
            }
            else if (response.status === 404)
            {
                let message = 'Data not found. Please try again.';

                Toast.error({
                    message: response.data.error.description
                        ? response.data.error.description
                        : message,
                });
            }
            else
            {
                let message = 'Something went wrong. Please try again.';

                Toast.error({
                    message: response.data.error.description
                        ? response.data.error.description
                        : message,
                });
            }
        },

        async loadPuroks()
        {
            if (!this.isBarangay) return false;

            this.puroksLoading = true;

            const response = await Http.get(`/resident/barangay/purok/options?brgyCode=${this.barangay.slug.code}`);

            this.puroksLoading = false;

            if (response.status == 200)
            {
                this.puroks = response.data.data;
            }
        },

        async loadStreets()
        {
            if (!this.isBarangay) return false;
            
            this.streetsLoading = true;

            const response = await Http.get(`/resident/barangay/street/options?brgyCode=${this.barangay.slug.code}`);

            this.streetsLoading = false;

            if (response.status == 200)
            {
                this.streets = response.data.data;
            }
        },

        async loadReportFieldOptions()
        {
            if (!this.isBarangay) return false;
            
            this.availableFieldsLoading = true;

            const response = await Http.get(`/resident/report/field/options`);

            this.availableFieldsLoading = false;

            if (response.status == 200)
            {
                let listOfFields = response.data.data;
                let keys = Object.keys(listOfFields);

                keys.forEach(row => {
                    this.availableFields.push({
                        name: listOfFields[row].name,
                        value: listOfFields[row].field
                    })
                });
            }
        },

        onSelectField(event)
        {
            this.errors = {};

            let value = event.target.value;

            let checking = this.form.fields.find(row => row == value);

            if (checking) return this.errors.fields = ['Field is already selected.'];

            this.form.fields.push(value);
        },

        onRemoveField(index)
        {
            this.form.fields.splice(index, 1);
        },

        displayField(value)
        {
            if (!this.availableFields.length) return false;

            return this.availableFields.find(row => row.value == value).name;
        },

        checkUrlQuery(url)
        {
            if (url.includes('?'))
                return '&';

            else
                return '?';
        },

        initialize()
        {
            let date = new Date();
            let year = date.getFullYear();

            this.form.from = `${year}-01-01`;
            this.form.to = `${year}-12-31`;
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },

        closeModal()
        {
            this.$parent.toggleModal('download', false);
        },
    },
};
</script>
