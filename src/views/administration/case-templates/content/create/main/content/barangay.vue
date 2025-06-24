<template>
    <div>
        <div>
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
                        :placeholder="'ex. SANTA RITA'"/>
                </div>
                <div v-if="loading">
                    <ap-loader
                        :size="'small'" />
                </div>
            </ap-grid>
        </div>

        <div class="ap-margin-small-top">
            <div v-if="hasBarangay">
                <p class="ap-margin-remove ap-text-italic">
                    Selected Barangay:
                </p>
                <div class="ap-margin-xsmall-top">
                    <div class="ap-card ap-card-body ap-card-default ap-padding ap-text-center">
                        <ap-avatar
                            :shape="'circle'"
                            :src="barangay.city_logo"
                            :label="'C'"
                            :size="'medium'" />

                        <ap-avatar
                            :shape="'circle'"
                            :src="barangay.barangay_logo"
                            :label="'B'"
                            :size="'medium'" />

                        <div class="ap-margin-top">
                            <h4 class="ap-margin-remove">
                                BRGY {{barangay.barangay.name}}
                            </h4>

                            <p class="ap-margin-remove">
                                {{barangay.city.name}}, {{barangay.province.name}}
                            </p>
                        </div>
                    </div>
                </div>
                <div class="ap-margin-xsmall-top ap-text-center">
                    <ap-button
                        :color="'danger'"
                        :size="'small'"
                        :outline="true"
                        @click="onRemove()">
                        REMOVE
                    </ap-button>
                </div>
            </div>
            <p class="ap-text-italic ap-margin-remove"
                v-else>
                No selected barangay yet
            </p>
        </div>
    </div>
</template>

<script>
import { mapGetters } from 'vuex';

import Http from '@/services';

import { Form } from '@/utils';

export default
{
    data()
    {
        return {
            keyword: '',
            loading: false,
            autocompleteOpen: false,
            result: [],

            barangay: {},
        };
    },

    computed:
    {
        ...mapGetters({
            isLoading: 'adminCaseTemplate/isLoading',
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

        hasBarangay()
        {
            return Object.keys(this.barangay).length > 0;
        },
    },

    methods:
    {
        async search(isFirst = false)
        {
            this.loading = true;

            this.result = [];

            const response = await Http.get(`/administration/case-template/barangays?search=${this.keyword}`);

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

            this.keyword = data.barangay.name;

            this.form.barangayCode = data.slug.code;

            this.barangay = data;
        },

        onRemove()
        {
            this.keyword = '';

            this.form.barangayCode = '';

            this.barangay = {};
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },
    },
};
</script>
