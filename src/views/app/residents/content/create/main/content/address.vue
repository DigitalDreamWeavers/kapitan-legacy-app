<template>
    <div class="ap-margin-small-top">

        <ap-grid :gutter="'small'"
            class="ap-margin-top">
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <div v-if="form.barangay_id">
                    <label class="ap-text-bold ap-form-label"
                        :class="{ 'ap-text-danger': hasError('barangay_purok_id')}">
                        Purok/Sitio
                    </label>
                    <select
                        v-if="!puroksLoading"
                        class="ap-select"
                        v-model="form.barangay_purok_id"
                        :readonly="isLoading('store')">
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
                <ap-input
                    v-else
                    :label="'Purok/Sitio'"
                    :value="'Select a barangay first...'"
                    :disabled="true" />
            </div>
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <div v-if="form.barangay_id">
                    <label class="ap-text-bold ap-form-label"
                        :class="{ 'ap-text-danger': hasError('barangay_street_id')}">
                        Street
                    </label>

                    <select
                        v-if="!streetsLoading"
                        class="ap-select"
                        v-model="form.barangay_street_id"
                        :readonly="isLoading('store')">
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
                <ap-input
                    v-else
                    :label="'Street'"
                    :value="'Select a barangay first...'"
                    :disabled="true" />
            </div>

            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <ap-input
                    type="text"
                    :readonly="isLoading('store')"
                    :label="'House No.'"
                    :placeholder="'ex. #107'"
                    v-model="form.house_number"
                    :error="hasError('house_number') ? errors.house_number[0] : ''"/>
            </div>
        </ap-grid>

        <small class="ap-text-italic">
            <span class="ap-text-bold">NOTE:</span> If selection is not applicable, kindly leave it as blank.
        </small>

        <div class="ap-margin-top">
            <ap-input
                list="residentTypeOptions"
                type="text"
                :readonly="isLoading('store')"
                :label="'Type of Resident'"
                :placeholder="'ex. RENTER'"
                v-model="form.resident_type"
                :error="hasError('resident_type') ? errors.resident_type[0] : ''"/>

            <datalist id="residentTypeOptions">
                <option value="OWNER" />
                <option value="RENTER" />
                <option value="BOARDERS" />
                <option value="CARETAKER" />
                <option value="RELATIVE OWNER" />
                <option value="OTHERS:" />
            </datalist>
        </div>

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

        barangayId()
        {
            return this.form.barangay_id;
        },
    },

    methods:
    {
        async loadPuroks()
        {
            if (!this.form.barangay_id) return false;

            this.puroksLoading = true;

            const response = await Http.get(`/resident/barangay/puroks?barangayId=${this.form.barangay_id}`);

            this.puroksLoading = false;

            if (response.status == 200)
            {
                this.puroks = response.data.data;
            }
        },

        async loadStreets()
        {
            if (!this.form.barangay_id) return false;
            
            this.streetsLoading = true;

            const response = await Http.get(`/resident/barangay/streets?barangayId=${this.form.barangay_id}`);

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

    watch:
    {
        barangayId()
        {
            this.loadPuroks();
            this.loadStreets();
        },
    },
};
</script>
