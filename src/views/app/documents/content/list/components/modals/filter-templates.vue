<template>
    <ap-modal
        :isOpen.sync="$parent.$data.filterTemplatesModal"
        :isCenter="true">

        <ap-modal-body>
            <ap-modal-title>
                Filter Templates
            </ap-modal-title>

            <hr class="ap-margin-small-top">

            <div class="ap-margin-top">
                <p class="ap-text-italic">
                    Select a template to be filtered:
                </p>
                
                <div v-if="!isLoading('templates')">
                    <div class="ap-custom-scroll">
                        <ul class="ap-list ap-list-divider"
                            v-if="templates.length">
                            <li v-for="(item, index) in templates"
                                :key="index"
                                class="ap-point ap-text-bold"
                                @click="onSet(item.id)">
                                <i class="lni lni-funnel ap-margin-right"></i> {{item.name}} ({{item.constituent_type.name}})
                            </li>
                        </ul>
                        <ap-card-empty
                            v-else
                            :label="'no available templates'" />
                    </div>
                    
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
        };
    },

    created()
    {
        this.loadTemplates();
    },

    computed:
    {
        ...mapGetters({
            accessUser: 'auth/accessUser',
            templates: 'appDocument/templates',
            isLoading: 'appDocument/isLoading'
        }),

        isBarangay()
        {
            return this.accessUser.account_type.id == 2;
        },

        filterTemplatesModal()
        {
            return this.$parent.$data.filterTemplatesModal;
        },
    },

    methods:
    {
        ...mapActions({
            onSetFilter: 'appDocument/onSetFilter',
            loadPrerequisite: 'appDocument/loadPrerequisite'
        }),

        async onSet(filter)
        {
            this.$router.replace({
                ...this.$router.currentRoute,
                query:
                {
                    'filter[templateId]': filter
                }
            });

            this.onSetFilter(filter);

            this.closeModal();
        },

        async loadTemplates()
        {
            if (this.isBarangay && !this.templates.length)
            {
                this.loadPrerequisite({
                    url: '/document/templates/filters',
                    action: 'templates'
                });
            }
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },

        closeModal()
        {
            this.$parent.toggleModal('filterTemplates', false);
        },
    },

    watch:
    {
        filterTemplatesModal(val)
        {
            if (val) this.loadTemplates();
        },
    },
};
</script>

<style scoped>
    .ap-custom-scroll {
        height: 200px;
        overflow: hidden;
    }
    .ap-custom-scroll:hover {
        overflow-y: scroll;
    }
</style>