<template>
    <div class="ap-animate ap-animate-fade-in">

        <div class="ap-margin-top">

            <ap-grid :gutter="'small'"
                class="ap-flex-middle">
                <div class="ap-width-expand">
                    <ap-autocomplete
                        type="search"
                        :label="'Search a Resident'"
                        :loading="loading"
                        :isOpen.sync="autocompleteOpen"
                        :doneTyping="search"
                        :onSelect="select"
                        :items="result"
                        v-model="keyword"
                        :placeholder="'ex. DELA CRUZ'"/>
                </div>
                <div v-if="loading">
                    <ap-loader
                        :size="'small'" />
                </div>
            </ap-grid>

            <div class="ap-margin-small-top">
                <div v-if="hasConstituent">
                    <p class="ap-margin-remove ap-text-italic">
                        Selected Resident:
                    </p>
                    <div class="ap-margin-xsmall-top">
                        <div class="ap-card ap-card-body ap-card-default ap-padding ap-text-center">
                            <ap-avatar
                                v-if="!constituentLoading"
                                :shape="'circle'"
                                :outline="true"
                                :src="constituent.photo"
                                :label="`${constituent.first_name[0]}${constituent.last_name}`"
                                :size="'large'" />
                            <ap-placeholder
                                v-else
                                :type="'image'"
                                :width="'96px'"
                                :height="'96px'" />

                            <h4 class="ap-margin-remove"
                                v-if="!constituentLoading">
                                {{fullName}}
                            </h4>
                            <ap-placeholder
                                :size="'medium'"
                                v-else />

                            <p class="ap-margin-remove"
                                v-if="!constituentLoading">
                                {{constituent.gender.name}}
                                &middot;
                                {{age}} yrs old
                            </p>
                            <ap-placeholder
                                :size="'small'"
                                v-else />

                            <div class="ap-margin-small-top"
                                v-if="!constituentLoading">
                                <span class="badge bg-primary ap-margin-xsmall-right"
                                    style="font-size: 12px;">
                                    {{constituent.barangay.name}}
                                </span>
                            </div>

                            <div class="ap-margin-xsmall-top"
                                v-if="!constituentLoading">
                                <span class="badge bg-secondary">
                                    {{constituent.city.name}}, {{constituent.province.name}}
                                </span>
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
                    No selected resident yet
                </p>
            </div>

            <div class="ap-margin-small-top">
                <small class="ap-text-bold ap-text-danger"
                    v-if="hasError('constituentCode')">
                    <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                    {{errors.constituentCode[0]}}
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
            isLoading: 'appDocument/isLoading',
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
            return this.$parent.$parent.$data.form;
        },

        hasConstituent()
        {
            return Object.keys(this.$parent.$parent.$data.constituent).length > 0;
        },

        constituent()
        {
            return this.$parent.$parent.$data.constituent;
        },

        constituentLoading()
        {
            return this.$parent.$parent.$data.constituentLoading;
        },

        fullName()
        {
            return `${this.constituent.last_name}, ${this.constituent.first_name} ${this.constituent.middle_name ? this.constituent.middle_name:''}`;
        },

        age()
        {
            return Dater.age(this.constituent.date_of_birth);
        },
    },

    methods:
    {
        async search(isFirst = false)
        {
            this.loading = true;

            this.result = [];

            const response = await Http.get(`/document/barangay/${this.form.barangayCode}/residents?search=${this.keyword}`);

            this.loading = false;
            
            if (response.status === 200)
            {
                const items = [];

                if (response.data.data.length)
                {
                    response.data.data.forEach((row) =>
                    {
                        const item = {};
                        item.title = `${row.last_name}, ${row.first_name} ${row.middle_name ? row.middle_name:''}`;
                        item.label = `${row.gender.id == 1 ? 'MALE':'FEMALE'} ~ ${Dater.format(row.date_of_birth)}`;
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

            this.form.constituentCode = data.slug.code;

            this.$parent.$parent.$data.constituent = data;

            this.form.content.res_cert_no = data.code;
        },

        onRemove()
        {
            this.keyword = '';
            this.form.constituentCode = '';
            this.$parent.$parent.$data.constituent = {};
            this.form.content.res_cert_no = '';
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },
    },
};
</script>
