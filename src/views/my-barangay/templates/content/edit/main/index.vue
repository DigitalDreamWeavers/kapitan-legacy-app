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

                    <inputs-component />

                    <tables-component />

                    <content-component />
                    
                    <approvals-component />
                    
                    <settings-component />

                    <view-component />


                </fieldset>

                
                <div class="ap-margin ap-text-right"
                    v-if="!isLoading('edit')">
                    <router-link
                        v-if="!isLoading('update')"
                        class="ap-button ap-button-default ap-button-full-rounded ap-margin-small-right"
                        :to="`/barangay/templates/${$route.params.code}`">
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
import InputsComponent from './content/inputs';
import TablesComponent from './content/tables';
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
        InputsComponent,
        TablesComponent,
        ApprovalsComponent,
        ViewComponent,
    },

    data()
    {
        return {
            errors: {},

            residentInputs: [
                {
                    label: 'FULL NAME',
                    key: 'resident_full_name',
                },
                {
                    label: 'ADDRESS',
                    key: 'resident_address',
                },
                {
                    label: 'BIRTH DATE',
                    key: 'resident_date_of_birth',
                },
                {
                    label: 'BIRTH PLACE',
                    key: 'resident_place_of_birth',
                },
                {
                    label: 'AGE',
                    key: 'resident_age',
                },
                {
                    label: 'CIVIL STATUS',
                    key: 'resident_civil_status',
                },
                {
                    label: 'GENDER (MALE/FEMALE)',
                    key: 'resident_gender',
                },
                {
                    label: 'GENDER (He/She)',
                    key: 'resident_gender_pronoun_title_case',
                },
                {
                    label: 'GENDER (he/she)',
                    key: 'resident_gender_pronoun_lower_case',
                },
                {
                    label: 'GENDER (His/Her)',
                    key: 'resident_gender_possessive_title_case',
                },
                {
                    label: 'GENDER (his/her)',
                    key: 'resident_gender_possessive_lower_case',
                },
            ],

            establishmentInputs: [
                {
                    label: 'NAME OF ESTABLISHMENT',
                    key: 'establishment_name',
                },
                {
                    label: 'TYPE OF ESTABLISHMENT',
                    key: 'establishment_type',
                },
                {
                    label: 'ADDRESS',
                    key: 'establishment_address',
                },
                {
                    label: 'OWNER NAME',
                    key: 'establishment_owner_name',
                },
                {
                    label: 'OWNER CONTACT NO',
                    key: 'establishment_owner_contact_no',
                },
                {
                    label: 'OWNER ADDRESS',
                    key: 'establishment_owner_address',
                },
            ],

            buildingInputs: [
                {
                    label: 'ADDRESS',
                    key: 'lot_building_address',
                },
                {
                    label: 'NORTH',
                    key: 'lot_building_north',
                },
                {
                    label: 'SOUTH',
                    key: 'lot_building_south',
                },
                {
                    label: 'EAST',
                    key: 'lot_building_east',
                },
                {
                    label: 'WEST',
                    key: 'lot_building_west',
                },
                {
                    label: 'SIZE',
                    key: 'lot_building_size',
                },
                {
                    label: 'OWNER NAME',
                    key: 'lot_building_owner_name',
                },
                {
                    label: 'OWNER CONTACT NO',
                    key: 'lot_building_owner_contact_no',
                },
                {
                    label: 'OWNER ADDRESS',
                    key: 'lot_building_owner_address',
                },
            ],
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
            form: 'myBarangayTemplate/editForm',
            isLoading: 'myBarangayTemplate/isLoading',
        }),
    },

    methods:
    {
        ...mapActions({
            edit: 'myBarangayTemplate/edit',
            update: 'myBarangayTemplate/update',
        }),

        async submit()
        {
            this.errors = {};
            
            const response = await this.update({
                url: `/my-barangay/template/${this.$route.params.code}`,
                form: this.form,
            });

            if (response.status === 200)
            {
                Toast.success({
                    message: 'Template has been updated.'
                });

                this.$router.push(`/barangay/templates/${response.data.slug.code}`);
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
                `/my-barangay/template/${this.$route.params.code}/edit`
            );

            if (response.status == 200)
            {
                if (!response.data.view.sidebar_background_color)
                {
                    this.form.view.sidebar_background_color = '#FFFFFF'
                }
            }
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },
    },
}
</script>
