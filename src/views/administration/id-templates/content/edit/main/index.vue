<template>
    <div class="ap-margin-auto ap-width-xxlarge ap-margin-top">
        <div class="card card-body ap-padding border-top border-primary border-0 border-4">
            <div>
                <label >Fill-out the form appropriately.</label>
            </div>
            
            <form class="ap-form-stacked ap-margin-top"
                @submit.prevent="submit()">
                <fieldset class="ap-fieldset">

                    <name-component />

                    <content-component />
                    
                    <approvals-component />
                    
                    <settings-component />

                    <view-component />

                    <div class="ap-margin">
                        <label class="ap-text-bold ap-form-label"
                            :class="{ 'ap-text-danger': hasError('registered_domain')}">
                            * Registered Domain
                        </label>

                        <select
                            class="ap-select"
                            :required="true"
                            v-model="form.registered_domain"
                            :readonly="isLoading('update')">
                            <option :value="''" disabled>-- select domain --</option>
                            <option :value="1">KAPITAN.PH</option>
                            <option :value="2">KABATAAN.PH</option>
                        </select>

                        <small class="ap-text-bold ap-text-danger"
                            v-if="hasError('registered_domain')">
                            <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                            {{errors.registered_domain[0]}}
                        </small>
                    </div>

                </fieldset>

                
                <div class="ap-margin ap-text-right"
                    v-if="!isLoading('edit')">
                    <router-link
                        v-if="!isLoading('update')"
                        class="ap-button ap-button-default ap-button-full-rounded ap-margin-small-right"
                        :to="`/administration/id-templates/${$route.params.code}`">
                        Cancel
                    </router-link>
                    <ap-button
                        type="submit"
                        :color="'primary'"
                        :rounded="true"
                        :loading="isLoading('update')">
                        Submit
                    </ap-button>
                </div>
            </form>
        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import { Form, Toast, Text } from '@/utils';

import NameComponent from './content/name';
import ContentComponent from './content/content';
import SettingsComponent from './content/settings';
import ApprovalsComponent from './content/approvals';
import ViewComponent from './content/view';

export default
{
    name: 'Main',

    components:
    {
        NameComponent,
        ContentComponent,
        SettingsComponent,
        ApprovalsComponent,
        ViewComponent,
    },

    data()
    {
        return {
            errors: {},
        };
    },

    created()
    {
        window.scrollTo(0,0);

        this.loadForm();
    },

    computed:
    {
        ...mapGetters({
            form: 'adminIDTemplate/editForm',
            isLoading: 'adminIDTemplate/isLoading',
        }),
    },

    methods:
    {
        ...mapActions({
            edit: 'adminIDTemplate/edit',
            update: 'adminIDTemplate/update',
        }),

        async submit()
        {
            this.errors = {};
            
            const response = await this.update({
                url: `/administration/id-template/${this.$route.params.code}`,
                form: this.form,
            });

            if (response.status === 200)
            {
                Toast.success({
                    message: 'ID Template has been updated.'
                });

                this.$router.push(`/administration/id-templates/${response.data.slug.code}`);
            }
            else if (response.status === 422)
            {
                this.errors = response.data.errors;

                Toast.error({
                    message: 'Form validation. Please double check your form.',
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

        async loadForm()
        {
            const response = await this.edit(
                `/administration/id-template/${this.$route.params.code}/edit`
            );

            if (response.status == 200)
            {
                if (!response.data.view.title_background_color)
                {
                    this.form.view.title_background_color = '#228CDB'
                }
            }
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },
    },
};
</script>
