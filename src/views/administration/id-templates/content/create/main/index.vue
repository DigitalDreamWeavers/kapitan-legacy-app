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

                    <content-component />

                    <approvals-component ref="signatureComponent" />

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
                            :readonly="isLoading('store')">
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

                
                <div class="ap-margin ap-text-right">
                    <router-link
                        v-if="!isLoading('store')"
                        class="ap-button ap-button-default ap-button-full-rounded ap-margin-small-right"
                        to="/administration/id-templates">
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
import ApprovalsComponent from './content/approvals';
import SettingsComponent from './content/settings';
import ViewComponent from './content/view';

export default
{
    name: 'Main',

    components:
    {
        BarangayComponent,
        NameComponent,
        ContentComponent,
        ApprovalsComponent,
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
                constituent_type_id: 1,
                name: '',
                description: '',
                view:
                {
                    index: 'default',
                    header: 'default.header',
                    front: 'default.front',
                    back: 'default.back',
                    title_background_color: '#228CDB'
                },
                content:
                {
                    title: 'BARANGAY RESIDENT\'S CARD',
                    salutation: '',
                    body: ''
                },
                options:
                {
                    with_barangay_id: 1,
                    with_control_no: 0,
                    with_qr_code: 0,
                    with_res_cert_no: 0,
                    with_or_no: 0,
                    with_ctc_no: 0,
                    with_ctc_date: 0,
                    with_issuance_date: 1,
                    with_expiration_date: 1,
                    with_applicant_photo: 1,
                    with_applicant_signature: 1,
                    with_left_thumbmark: 0,
                    with_right_thumbmark: 0,
                    with_left_approval: 1,
                    with_left_approval_signature: 0,
                    with_left_approval_substitute: 0,
                    with_left_approval_substitute_signature: 0,
                    with_right_approval: 1,
                    with_right_approval_signature: 0,
                    with_right_approval_substitute: 0,
                    with_right_approval_substitute_signature: 0,
                    expiration_date:
                    {
                        default: 'months',
                        specific: '',
                        months: '1'
                    }

                },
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
                left_signature: '',
                right_signature: '',
                registered_domain: '',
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
            isLoading: 'adminIDTemplate/isLoading',
        }),
    },

    methods:
    {
        ...mapActions({
            store: 'adminIDTemplate/store',
        }),

        async submit()
        {
            this.errors = {};

            const options = {
                format: 'png',
                circle: false,
            };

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
                url: '/administration/id-template',
                form: this.form,
            });

            if (response.status === 201)
            {
                Toast.success({
                    message: 'ID Template has been created.'
                });

                this.$router.push(`/administration/id-templates/${response.data.slug.code}`);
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
