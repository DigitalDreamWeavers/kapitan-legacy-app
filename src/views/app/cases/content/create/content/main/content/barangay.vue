<template>
    <div class="ap-animate ap-animate-fade-in">

        <div class="ap-margin-small-top">

            <div v-if="!isBarangay">
                <ap-grid :gutter="'small'"
                    class="ap-flex-middle">
                    <div class="ap-width-expand">
                        <ap-autocomplete
                            type="search"
                            :label="'Search a Barangay'"
                            :loading="loading"
                            :isOpen.sync="autocompleteOpen"
                            :doneTyping="search"
                            :onSelect="select"
                            :items="result"
                            v-model="keyword"
                            :placeholder="'ex. STA. RITA'"/>
                    </div>
                    <div v-if="loading">
                        <ap-loader
                            :size="'small'" />
                    </div>
                </ap-grid>
            </div>

            <div class="ap-card ap-card-body ap-card-small ap-card-default ap-margin-small-top">
                <div v-if="hasBarangay">
                    <div class="ap-margin-xsmall-top">
                        <div class="ap-text-center">
                            <ap-avatar
                                v-if="!barangayLoading"
                                :shape="'circle'"
                                :src="barangay.city_logo"
                                :label="'C'"
                                :size="'large'" />

                            <ap-placeholder
                                v-else
                                class="ap-placeholder-image-circle ap-margin-right"
                                :type="'image'"
                                :width="'96px'"
                                :height="'96px'" />

                            <ap-avatar
                                v-if="!barangayLoading"
                                :shape="'circle'"
                                :src="barangay.barangay_logo"
                                :label="'B'"
                                :size="'large'" />

                            <ap-placeholder
                                v-else
                                class="ap-placeholder-image-circle"
                                :type="'image'"
                                :width="'96px'"
                                :height="'96px'" />

                            <div class="ap-margin-top">
                                <h4 class="ap-margin-remove"
                                    v-if="!isLoading('show')">
                                    BRGY {{barangay.barangay.name}}
                                </h4>
                                <ap-placeholder
                                    class="ap-margin-xsmall-top"
                                    v-else
                                    :size="'medium'" />

                                <p class="ap-margin-remove"
                                    v-if="!isLoading('show')">
                                    {{barangay.city.name}}, {{barangay.province.name}}
                                </p>
                                <ap-placeholder
                                    v-else
                                    :size="'small'"
                                    :width="'80%'" />
                            </div>
                        </div>
                    </div>
                    <div class="ap-margin-xsmall-top ap-text-center">
                        <ap-button
                            v-if="!isBarangay"
                            type="button"
                            :color="'danger'"
                            :size="'small'"
                            :outline="true"
                            @click="onRemove()">
                            REMOVE
                        </ap-button>
                    </div>
                </div>
                <p class="ap-text-italic ap-margin-remove ap-text-center"
                    v-else>
                    No selected barangay yet
                </p>
            </div>

            <div class="ap-margin-small-top">
                <small class="ap-text-bold ap-text-danger"
                    v-if="hasError('barangayCode')">
                    <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                    {{errors.barangayCode[0]}}
                </small>
            </div>
            
        </div>
        
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import Http from '@/services';

import { Form, Dater } from '@/utils';

export default
{
    data()
    {
        return {
            keyword: '',
            loading: false,
            autocompleteOpen: false,
            result: [],
        };
    },

    computed:
    {
        ...mapGetters({
            accessUser: 'auth/accessUser',
            isLoading: 'appCase/isLoading',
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

        isBarangay()
        {
            return this.accessUser.account_type.id == 2;
        },

        form()
        {
            return this.$parent.$data.form;
        },

        hasBarangay()
        {
            return Object.keys(this.$parent.$data.barangay).length > 0;
        },

        barangay()
        {
            return this.$parent.$data.barangay;
        },

        barangayLoading()
        {
            return this.$parent.$data.barangayLoading;
        },
    },

    methods:
    {
        async search(isFirst = false)
        {
            this.loading = true;

            this.result = [];

            const response = await Http.get(`/case/barangays?search=${this.keyword}`);

            this.loading = false;
            
            if (response.status === 200)
            {
                const items = [];

                if (response.data.data.length)
                {
                    response.data.data.forEach((row) =>
                    {
                        const item = {};
                        item.title = `BARANGAY ${row.barangay.name}`;
                        item.label = `${row.city.name}, ${row.province.name}`;
                        item.data = row;
                        items.push(item);
                    });
                }

                this.result = items;

                this.autocompleteOpen = true;
            }
            else
            {
                console.error('No result');
            }
        },

        select(item)
        {
            this.errors = {};

            const data = item.data;

            this.keyword = data.name;

            this.form.barangayCode = data.slug.code;

            this.$parent.$data.barangay = data;

            const caseSetting = data.case_setting;

            if (caseSetting)
            {
                this.form.punong_barangay_name = caseSetting.punong_barangay_name;
                this.form.punong_barangay_position = caseSetting.punong_barangay_position;
                this.form.barangay_secretary_name = caseSetting.barangay_secretary_name;
                this.form.barangay_secretary_position = caseSetting.barangay_secretary_position;
                this.form.lupon_chairman_name = caseSetting.lupon_chairman_name;
                this.form.lupon_chairman_position = caseSetting.lupon_chairman_position;
                this.form.lupon_secretary_name = caseSetting.lupon_secretary_name;
                this.form.lupon_secretary_position = caseSetting.lupon_secretary_position;
                this.form.pangkat_chairman_name = caseSetting.pangkat_chairman_name;
                this.form.pangkat_chairman_position = caseSetting.pangkat_chairman_position;
                this.form.pangkat_secretary_name = caseSetting.pangkat_secretary_name;
                this.form.pangkat_secretary_position = caseSetting.pangkat_secretary_position;
                this.form.pangkat_member_name = caseSetting.pangkat_member_name;
                this.form.pangkat_member_position = caseSetting.pangkat_member_position;
                this.form.warrant_officer_name = caseSetting.warrant_officer_name;
                this.form.warrant_officer_position = caseSetting.warrant_officer_position;
            }
        },

        onRemove()
        {
            this.keyword = '';
            this.form.barangayCode = '';
            this.$parent.$data.barangay = {};

            this.form.punong_barangay_name = 'HON. ';
            this.form.punong_barangay_position = 'PUNONG BARANGAY';
            this.form.barangay_secretary_name = 'MR./MS.';
            this.form.barangay_secretary_position = 'BARANGAY SECRETARY';
            this.form.lupon_chairman_name = 'HON. ';
            this.form.lupon_chairman_position = 'LUPON CHAIRMAN';
            this.form.lupon_secretary_name = 'MR./MS.';
            this.form.lupon_secretary_position = 'LUPON SECRETARY';
            this.form.pangkat_chairman_name = 'HON.';
            this.form.pangkat_chairman_position = 'PANGKAT CHAIRMAN';
            this.form.pangkat_secretary_name = 'MR./MS.';
            this.form.pangkat_secretary_position = 'PANGKAT SECRETARY';
            this.form.pangkat_member_name = 'MR./MS.';
            this.form.pangkat_member_position = 'PANGKAT MEMBER';
            this.form.warrant_officer_name = 'MR./MS.';
            this.form.warrant_officer_position = 'WARRANT OFFICER';
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },
    },
};
</script>
