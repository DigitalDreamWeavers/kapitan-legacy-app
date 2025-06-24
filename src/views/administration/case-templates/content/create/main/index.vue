<template>
    <div class="ap-margin-auto ap-width-xxlarge ap-margin-top">
        <div class="card card-body ap-padding border-top border-primary border-0 border-4">
            <div>
                <label >Fill-out the form appropriately.</label>
            </div>
            
            <form class="ap-form-stacked ap-margin-top"
                @submit.prevent="submit()">
                <fieldset class="ap-fieldset">

                    <barangay-component />

                    <name-component />

                    <inputs-component />

                    <tables-component />

                    <content-component />

                    <settings-component />

                    <view-component />

                </fieldset>

                
                <div class="ap-margin ap-text-right">
                    <router-link
                        v-if="!isLoading('store')"
                        class="ap-button ap-button-default ap-button-full-rounded ap-margin-small-right"
                        to="/administration/case-templates">
                        Cancel
                    </router-link>
                    <ap-button
                        type="submit"
                        :color="'primary'"
                        :rounded="true"
                        :loading="isLoading('store')">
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

import BarangayComponent from './content/barangay';
import NameComponent from './content/name';
import ContentComponent from './content/content';
import SettingsComponent from './content/settings';
import InputsComponent from './content/inputs';
import TablesComponent from './content/tables';
import ViewComponent from './content/view';

export default
{
    name: 'Main',

    components:
    {
        BarangayComponent,
        NameComponent,
        InputsComponent,
        TablesComponent,
        ContentComponent,
        SettingsComponent,
        ViewComponent,

    },

    data()
    {
        return {
            errors: {},

            form:
            {
                barangayCode: '',
                case_level: '',
                name: '',
                description: '',
                view:
                {
                    index: 'default',
                    header: 'default.header',
                    content: 'default.content',
                    footer: 'default.footer',
                },
                content:
                {
                    title: '',
                    subtitle: '',
                    body: ''
                },
                options:
                {
                    show_case_full_header: 1,
                    show_punong_barangay: 1,
                    show_barangay_secretary: 1,
                    show_lupon_chairman: 1,
                    show_lupon_secretary: 1,
                    show_pangkat_chairman: 1,
                    show_pangkat_secretary: 1,
                    show_pangkat_member: 1,
                    show_warrant_officer: 1,
                },
                inputs: [],
                tables: [],
                committees:
                {
                    punong_barangay_name: '',
                    punong_barangay_position: 'PUNONG BARANGAY',
                    barangay_secretary_name: '',
                    barangay_secretary_position: 'BARANGAY SECRETARY',
                    lupon_chairman_name: '',
                    lupon_chairman_position: 'LUPON CHAIRMAN',
                    lupon_secretary_name: '',
                    lupon_secretary_position: 'LUPON SECRETARY',
                    pangkat_chairman_name: '',
                    pangkat_chairman_position: 'PANGKAT CHAIRMAN',
                    pangkat_secretary_name: '',
                    pangkat_secretary_position: 'PANGKAT SECRETARY',
                    pangkat_member_name: '',
                    pangkat_member_position: 'PANGKAT MEMBER',
                    warrant_officer_name: '',
                    warrant_officer_position: 'WARRANT OFFICER',
                },
            },
        };
    },

    created()
    {
        window.scrollTo(0,0);
    },

    computed:
    {
        ...mapGetters({
            isLoading: 'adminCaseTemplate/isLoading',
        }),
    },

    methods:
    {
        ...mapActions({
            store: 'adminCaseTemplate/store',
        }),

        async submit()
        {
            this.errors = {};
            
            const response = await this.store({
                url: '/administration/case-template',
                form: this.form,
            });

            if (response.status === 201)
            {
                Toast.success({
                    message: 'Case template has been created.'
                });

                this.$router.push(`/administration/case-templates/${response.data.slug.code}`);
            }
            else if (response.status === 422)
            {
                this.errors = response.data.errors;

                Toast.error({
                    message: 'Form validation. Please double check your form.'
                });

                window.scrollTo(0,0);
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

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },
    },
}
</script>
