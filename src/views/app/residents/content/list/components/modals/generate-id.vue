<template>
    <ap-modal
        :isOpen.sync="$parent.$data.generateIDModal"
        :isCenter="true">

        <ap-modal-body>
            <ap-modal-title>
                Generate ID
            </ap-modal-title>

            <hr class="ap-margin-small-top">

            <div class="ap-margin-top">
                <p class="ap-text-bold ap-text-italic">
                    Available ID Templates:
                </p>

                <div v-if="!templatesLoading">
                    <ul class="ap-list ap-list-divider"
                        v-if="templates.length">
                        <li
                            v-for="(item, index) in templates"
                            :key="index">
                            <ap-grid
                                :gutter="'small'">
                                <div class="ap-width-expand@m">
                                    <a class="ap-link-reset ap-point"
                                        @click="submit(item)">
                                        <p class="ap-text-bold ap-margin-remove">
                                            <i class="bx bx-id-card ap-margin-xsmall-right"></i> {{item.name}}
                                        </p>
                                    </a>
                                    
                                </div>
                                <div class="ap-text-right@m">
                                    <ap-loader
                                        v-if="submitLoading || downloadLoading"
                                        :size="'small'" />
                                </div>
                            </ap-grid>
                        </li>
                    </ul>
                    <ap-card-empty
                        v-else
                        :label="'no available id templates'" />
                </div>
                <div v-else
                    class="ap-text-center">
                    <ap-loader
                        :size="'large'" />
                    <p class="ap-text-italic">
                        Loading ID templates...
                    </p>
                </div>

                <div class="ap-margin ap-text-right">
                    <ap-button
                        v-if="!submitLoading && !downloadLoading"
                        type="button"
                        class="ap-margin-small-right"
                        :rounded="true"
                        @click="closeModal()">
                        Cancel
                    </ap-button>
                </div>
            </div>
        </ap-modal-body>
    </ap-modal>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import Http from '@/services';

import { Form, Toast } from '@/utils';

export default
{
    data()
    {
        return {
            errors: {},

            submitLoading: false,
            downloadLoading: false,

            templates: [],
            templatesLoading: false,
        };
    },

    created()
    {
        this.loadIdTemplates();
    },

    computed:
    {
        ...mapGetters({
            selected: 'appResident/selected',
            isLoading: 'appResident/isLoading',
        }),

        fullName()
        {
            return `${this.selected.first_name} ${this.selected.last_name}`;
        },

        generateIdModal()
        {
            return this.$parent.$data.generateIDModal;
        },
    },

    methods:
    {
        async submit(template)
        {
            this.errors = {};

            this.submitLoading = true;
            
            const response = await Http.get(
                `/resident/${this.selected.slug.code}/identification/store?templateCode=${template.slug.code}`
            );

            this.submitLoading = false;

            if (response.status === 201)
            {
                this.download(response.data);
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

        async download(id)
        {
            this.downloadLoading = true;

            const response = await Http.get(`/resident/${this.selected.slug.code}/identification/${id.slug.code}/download`);

            this.downloadLoading = false;

            if (response.status == 200)
            {
                window.open(response.data.path);

                this.closeModal();

                Toast.success({
                    message: 'Resident ID has been generated.'
                });
            }
        },

        async loadIdTemplates()
        {
            this.templatesLoading = true;

            const response = await Http.get(`/resident/${this.selected.slug.code}/barangay/id-templates?filter[registeredDomain]=${process.env.APP_DOMAIN_REGISTRATION}`);

            this.templatesLoading = false;

            if (response.status == 200)
            {
                this.templates = response.data.data;
            }
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },

        closeModal()
        {
            this.$parent.toggleModal('generateID', false);
        },
    },

    watch:
    {
        generateIdModal(val)
        {
            if (val) this.loadIdTemplates();
        },
    },
};
</script>
