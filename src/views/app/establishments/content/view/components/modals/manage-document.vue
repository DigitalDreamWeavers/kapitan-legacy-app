<template>
    <ap-modal
        :isOpen.sync="$parent.$data.manageDocumentModal"
        :isCenter="true">

        <ap-modal-body>
            <ap-modal-title>
                Generate Document
            </ap-modal-title>

            <hr class="ap-margin-small-top">

            <div class="ap-margin-top">
                <p class="ap-text-italic">
                    Select a document to generate for <span class="ap-text-bold">{{establishment.name}}</span>:
                </p>
                
                <div v-if="!templatesLoading">
                    <ul class="ap-list ap-list-divider"
                        v-if="templates.length">
                        <li v-for="(item, index) in templates"
                            :key="index"
                            class="ap-point ap-text-bold"
                            @click="redirect(item.slug.code)">
                            <i class="lni lni-empty-file ap-margin-right"></i> {{item.name}}
                        </li>
                    </ul>

                    <ap-card-empty
                        v-else
                        :label="'no available templates'" />
                </div>
                <div v-else
                    class="ap-text-center">
                    <ap-loader
                        :size="'large'" />
                    <p class="ap-text-italic">
                        Loading templates...
                    </p>
                </div>

                <div class="ap-margin ap-text-right">
                    <ap-button
                        type="button"
                        class="ap-margin-small-right"
                        :rounded="true"
                        @click="closeModal()">
                        Close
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

            templates: [],
            templatesLoading: false,
        };
    },

    created()
    {
        this.loadTemplates();
    },

    computed:
    {
        ...mapGetters({
            // templates: 'appEstablishment/templates',
            establishment: 'appEstablishment/selected',
            isLoading: 'appEstablishment/isLoading',
        }),

        manageDocumentModal()
        {
            return this.$parent.$data.manageDocumentModal;
        },
    },

    methods:
    {
        async redirect(templateSlugCode)
        {
            await this.closeModal();

            this.$router.push(`/documents/create?barangay=${this.establishment.profile.slug.code}&constituent=${this.establishment.slug.code}&constituentType=3&template=${templateSlugCode}`);
        },

        async loadTemplates()
        {
            this.templatesLoading = true;

            const response = await Http.get(`/establishment/${this.establishment.slug.code}/barangay/templates`);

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
            this.$parent.toggleModal('manageDocument', false);
        },
    },

    watch:
    {
        manageDocumentModal(val)
        {
            if (val) this.loadTemplates();
        },
    },
};
</script>
