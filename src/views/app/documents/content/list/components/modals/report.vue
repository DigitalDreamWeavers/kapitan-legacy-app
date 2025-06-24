<template>
    <ap-modal
        :isOpen.sync="$parent.$data.reportModal"
        :isCenter="true">

        <ap-modal-body>
            <ap-modal-title>
                Download Generated Documents Report
            </ap-modal-title>

            <hr class="ap-margin-small-top">

            <div class="ap-margin-top">

                <p>
                    You are about to download a <span class="ap-text-bold">Generated Documents Report</span>.
                </p>

                <form class="ap-form-stacked"
                    @submit.prevent="submit()">
                    <fieldset class="ap-fieldset">

                        <ap-grid :gutter="'small'">
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <ap-input
                                    type="date"
                                    :required="true"
                                    :label="'From'"
                                    v-model="form.from" />
                            </div>
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <ap-input
                                    type="date"
                                    :required="true"
                                    :label="'To'"
                                    v-model="form.to" />
                            </div>
                        </ap-grid>

                        <div class="ap-margin-small-top"
                            v-if="hasError('date')">
                            <small class="ap-text-bold ap-text-danger">
                                <i class="fa fa-exclamation-triangle"></i> {{errors.date[0]}}
                            </small>
                        </div>

                        <p class="ap-text-italic">
                            You may also select specific document templates to be filtered by filling-out the form below or just leave it blank to generate all documents.
                        </p>

                        <div class="ap-form-stacked ap-margin-top">
                            
                            <ap-grid :gutter="'small'"
                                class="ap-flex-middle">
                                <div class="ap-width-expand">
                                    <ap-autocomplete
                                        type="search"
                                        :label="'Search a document'"
                                        :loading="loading"
                                        :isOpen.sync="autocompleteOpen"
                                        :doneTyping="search"
                                        :onSelect="select"
                                        :items="result"
                                        v-model="keyword"
                                        :placeholder="'ex. Clearance'"/>
                                </div>
                                <div v-if="loading">
                                    <ap-loader
                                        :size="'small'" />
                                </div>
                            </ap-grid>

                            <div class="ap-margin-small-top">
                                <div v-if="documents.length">
                                    <div class="ap-inline ap-margin-small-right">
                                        <p class="ap-margin-remove ap-text-italic">
                                            Selected Documents:
                                        </p>
                                    </div>
                                    <div class="ap-margin-small-top">
                                        <ap-chips
                                            v-for="(document, index) in documents"
                                            :key="index"
                                            :item="{ value: document.name }"
                                            @reset="onRemove(index)" />
                                    </div>

                                </div>
                                <p class="ap-text-italic ap-margin-remove"
                                    v-else>
                                    No selected document yet
                                </p>
                            </div>

                            <div class="ap-margin-small-top">
                                <small class="ap-text-bold ap-text-danger"
                                    v-if="hasError('document')">
                                    <i class="fa fa-exclamation-triangle ap-margin-xsmall-right"></i>
                                    {{errors.document[0]}}
                                </small>
                            </div>
                        </div>
                    </fieldset>

                    <div class="ap-margin ap-text-right">
                        <ap-button
                            v-if="!isLoading"
                            type="button"
                            class="ap-margin-small-right"
                            :outline="true"
                            @click="closeModal()">
                            Cancel
                        </ap-button>
                        <ap-button
                            type="submit"
                            :color="'primary'"
                            :loading="isLoading">
                            Submit
                        </ap-button>
                    </div>
                </form>
            </div>
        </ap-modal-body>
    </ap-modal>
</template>

<script>
import { mapGetters } from 'vuex';

import Http from '@/services';

import { Form, Toast, Dater } from '@/utils';

export default
{
    data()
    {
        return {
            errors: {},

            isLoading: false,

            documents: [],

            keyword: '',
            loading: false,
            autocompleteOpen: false,
            result: [],

            form:
            {
                from: '',
                to: '',
            }
        };
    },

    created()
    {
        this.initialize();
    },

    computed:
    {
        ...mapGetters({
            accessUser: 'auth/accessUser',
        }),

        dateRange()
        {
            let dateRange = this.$route.query['range[created]'];

            let range = dateRange.split(',');

            return {
                from: range[0],
                to: range[1]
            }
        },
    },

    methods:
    {
        async submit()
        {
            this.errors = {};

            let documents = '';

            if (this.documents.length)
            {
                this.documents.forEach((row, index) => {
                    documents += row.code;
                    if (index != this.documents.length-1) documents += ',';
                });
            }

            this.isLoading = true;

            const response = await Http.get(
                `/documents/print?from=${this.form.from}&to=${this.form.to}${documents?'&documents='+documents:''}`
            );

            this.isLoading = false;

            if (response.status === 200)
            {
                window.open(response.data.path, '_blank');

                this.keyword = '';
                this.documents = [];

                this.closeModal();

                Toast.success({
                    message: 'Documents report has been generated.'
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

        async search(isFirst = false)
        {
            this.loading = true;

            this.result = [];

            const response = await Http.get(`/document/barangay/${this.accessUser.barangay_profile.slug.code}/templates?search=${this.keyword}`);

            this.loading = false;
            
            if (response.status === 200)
            {
                const items = [];

                if (response.data.data.length)
                {
                    response.data.data.forEach((row) =>
                    {
                        const item = {};
                        item.title = `${row.name}`;
                        item.label = `${row.constituent_type.name}`;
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

            let checking = this.documents.find(row => row.code == data.slug.code);

            // if (checking)
            //     return this.errors['document'] = ['Selected document already exists.'];

            this.documents.push({
                name: data.name,
                code: data.slug.code
            });
        },

        onRemove(index)
        {
            this.documents.splice(index, 1);
        },

        initialize()
        {
            this.form.from = Dater.rawToday();
            this.form.to = Dater.rawToday();
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },

        closeModal()
        {
            this.$parent.toggleModal('report', false);
        },
    },
};
</script>
