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

                    <approvals-component ref="signatureComponent" />

                    <settings-component />

                    <border-component ref="borderComponent" />

                    <view-component />

                </fieldset>

                
                <div class="ap-margin ap-text-right">
                    <router-link
                        v-if="!isLoading('store')"
                        class="ap-button ap-button-default ap-button-full-rounded ap-margin-small-right"
                        to="/administration/templates">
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
import ApprovalsComponent from './content/approvals';
import ViewComponent from './content/view';
import BorderComponent from './content/border';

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
        ApprovalsComponent,
        ViewComponent,
        BorderComponent,
    },

    data()
    {
        return {
            errors: {},

            form:
            {
                barangayCode: '',
                constituent_type_id: '',
                name: '',
                description: '',
                view:
                {
                    index: 'default',
                    header: 'default.header',
                    sidebar: 'default.sidebar',
                    content: 'default.content',
                    footer: 'default.footer',
                    sidebar_background_color: '#FFFFFF'
                },
                content:
                {
                    title: '',
                    salutation: '',
                    body: ''
                },
                options:
                {
                    with_barangay_id: 1,
                    with_control_no: 1,
                    with_qr_code: 1,
                    with_res_cert_no: 1,
                    with_or_no: 1,
                    with_or_amount: 1,
                    with_ctc_no: 1,
                    with_ctc_date: 1,
                    with_ctc_place: 1,
                    with_issuance_date: 1,
                    with_expiration_date: 1,
                    with_applicant_photo: 1,
                    with_applicant_signature: 1,
                    with_left_thumbmark: 1,
                    with_right_thumbmark: 1,
                    with_left_approval: 1,
                    with_left_approval_signature: 1,
                    with_left_approval_substitute: 0,
                    with_left_approval_substitute_signature: 0,
                    with_right_approval: 1,
                    with_right_approval_signature: 1,
                    with_right_approval_substitute: 0,
                    with_right_approval_substitute_signature: 0,
                    expiration_date:
                    {
                        default: 'months',
                        specific: '',
                        months: '1'
                    }

                },
                inputs: [],
                tables: [],
                approvals:
                {
                    left_approval:
                    {
                        label: 'ATTESTED BY:',
                        name: '',
                        position: '',
                    },
                    right_approval:
                    {
                        label: 'APPROVED BY:',
                        name: '',
                        position: '',
                    },
                    left_approval_substitute:
                    {
                        label: '',
                        name: '',
                        position: '',
                    },
                    right_approval_substitute:
                    {
                        label: '',
                        name: '',
                        position: '',
                    },
                },
                header_border_for_upload: false,
                header_border: '',
                left_signature: '',
                right_signature: '',
                left_signature_substitute: '',
                right_signature_substitute: '',
            },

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
    },

    computed:
    {
        ...mapGetters({
            isLoading: 'adminTemplate/isLoading',
        }),
    },

    methods:
    {
        ...mapActions({
            store: 'adminTemplate/store',
        }),

        async submit()
        {
            this.errors = {};

            const options = {
                format: 'png',
                circle: false,
            };

            if (this.form.header_border_for_upload)
            {
                await this.$refs.borderComponent.$refs.borderRef.result(options, (output) =>
                {
                    this.form.header_border = output;
                });
            }

            if (this.form.options.with_left_approval_signature)
            {
                await this.$refs.signatureComponent.$refs.leftSignatureRef.result(options, (output) =>
                {
                    this.form.left_signature = output;
                });
            }

            if (this.form.options.with_right_approval_signature)
            {
                await this.$refs.signatureComponent.$refs.rightSignatureRef.result(options, (output) =>
                {
                    this.form.right_signature = output;
                });
            }
            
            const response = await this.store({
                url: '/administration/template',
                form: this.form,
            });

            if (response.status === 201)
            {
                Toast.success({
                    message: 'Template has been created.'
                });

                this.$router.push(`/administration/templates/${response.data.slug.code}`);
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
