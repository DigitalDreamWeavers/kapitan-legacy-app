<template>
    <div class="ap-margin-top">
        <p class="ap-text-bold ap-text-primary">
            LOT/BUILDING INFORMATION
        </p>

        <hr>

        <ap-grid :gutter="'small'"
            class="ap-margin-top">
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                <div class="ap-margin">
                    <label class="ap-text-bold ap-form-label"
                        :class="{ 'ap-text-danger': hasError('classification')}">
                        * Classification
                    </label>

                    <select
                        v-if="!isLoading('edit')"
                        class="ap-select"
                        :required="true"
                        v-model="form.classification"
                        :readonly="isLoading('update')">
                        <option :value="''" disabled>-- select classification --</option>
                        <option :value="1">LOT ONLY</option>
                        <option :value="2">BUILDING ONLY</option>
                        <option :value="3">LOT AND BUILDING</option>
                        <option :value="4">OTHER</option>
                    </select>
                    <ap-placeholder
                        v-else
                        :size="'medium'"/>

                    <small class="ap-text-bold ap-text-danger"
                        v-if="hasError('classification')">
                        <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                        {{errors.classification[0]}}
                    </small>
                </div>
            </div>
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                <ap-input
                    v-if="!isLoading('edit')"
                    type="text"
                    :readonly="isLoading('update')"
                    :label="'Size'"
                    :placeholder="'ex. 800 sqm.'"
                    v-model="form.size"
                    :error="hasError('size') ? errors.size[0] : ''"/>
                <div v-else>
                    <label class="ap-form-label ap-text-bold">
                        Size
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
                    :required="true"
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

        <ap-grid :gutter="'small'"
            class="ap-margin-top">
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                <ap-input
                    v-if="!isLoading('edit')"
                    type="text"
                    :required="true"
                    :readonly="isLoading('update')"
                    :label="'* North'"
                    :placeholder="'ex. NORTH'"
                    v-model="form.north"
                    :error="hasError('north') ? errors.north[0] : ''"/>
                <div v-else>
                    <label class="ap-form-label ap-text-bold">
                        * North
                    </label>
                    <ap-placeholder
                        :size="'medium'"/>
                </div>
            </div>
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                <ap-input
                    v-if="!isLoading('edit')"
                    type="text"
                    :required="true"
                    :readonly="isLoading('update')"
                    :label="'* South'"
                    :placeholder="'ex. SOUTH'"
                    v-model="form.south"
                    :error="hasError('south') ? errors.south[0] : ''"/>
                <div v-else>
                    <label class="ap-form-label ap-text-bold">
                        * South
                    </label>
                    <ap-placeholder
                        :size="'medium'"/>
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
                    :label="'* East'"
                    :placeholder="'ex. EAST'"
                    v-model="form.east"
                    :error="hasError('east') ? errors.east[0] : ''"/>
                <div v-else>
                    <label class="ap-form-label ap-text-bold">
                        * East
                    </label>
                    <ap-placeholder
                        :size="'medium'"/>
                </div>
            </div>
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                <ap-input
                    v-if="!isLoading('edit')"
                    type="text"
                    :required="true"
                    :readonly="isLoading('update')"
                    :label="'* West'"
                    :placeholder="'ex. WEST'"
                    v-model="form.west"
                    :error="hasError('west') ? errors.west[0] : ''"/>
                <div v-else>
                    <label class="ap-form-label ap-text-bold">
                        * West
                    </label>
                    <ap-placeholder
                        :size="'medium'"/>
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
            form: 'appBuilding/editForm',
            isLoading: 'appBuilding/isLoading',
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

            const response = await Http.get(`/building/barangay/${this.accessUser.barangay_profile.slug.code}/puroks`);

            this.puroksLoading = false;

            if (response.status == 200)
            {
                this.puroks = response.data.data;
            }
        },

        async loadStreets()
        {
            this.streetsLoading = true;

            const response = await Http.get(`/building/barangay/${this.accessUser.barangay_profile.slug.code}/streets`);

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
