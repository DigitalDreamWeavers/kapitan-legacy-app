<template>
    <div class="ap-margin-top">

        <ap-grid :gutter="'small'">
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                
                <form-component />

            </div>
            <div class="ap-width-1-1@s ap-width-2-3@m ap-width-2-3@l">

                <preview-component
                    v-if="hasBarangay && hasTemplate" />

                <div class="card card-body border-top border-primary border-0 border-4"
                    v-else>
                    <ap-card-empty
                        :label="'no preview yet'" />
                </div>
            </div>
        </ap-grid>

        <update-left-signature-modal />

        <update-right-signature-modal />

        <update-left-signature-substitute-modal />

        <update-right-signature-substitute-modal />
        
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import Http from '@/services';

import { Form, Toast, Dater } from '@/utils';

import FormComponent from './content/form';
import PreviewComponent from './content/preview';

import UpdateLeftSignatureModal from './components/modals/update-left-signature';
import UpdateRightSignatureModal from './components/modals/update-right-signature';
import UpdateLeftSignatureSubstituteModal from './components/modals/update-left-signature-substitute';
import UpdateRightSignatureSubstituteModal from './components/modals/update-right-signature-substitute';

export default
{
    name: 'Main',

    components:
    {
        FormComponent,
        PreviewComponent,

        UpdateLeftSignatureModal,
        UpdateRightSignatureModal,
        UpdateLeftSignatureSubstituteModal,
        UpdateRightSignatureSubstituteModal,
    },

    data()
    {
        return {
            errors: {},

            updateLeftSignatureModal: false,
            updateRightSignatureModal: false,
            updateLeftSignatureSubstituteModal: false,
            updateRightSignatureSubstituteModal: false,

            form:
            {
                barangayCode: '',
                constituentCode: '',
                templateCode: '',
                constituent_type_id: '',

                view:
                {
                    index: 'default',
                    header: 'default.header',
                    sidebar: 'default.sidebar',
                    content: 'default.content',
                    footer: 'default.footer',
                },
                content: {},
                options: {},
                inputs: [],
                tables: [],
                approvals: {},

                left_signature: '',
                right_signature: '',
                left_signature_substitute: '',
                right_signature_substitute: '',

                left_signature_for_upload: false,
                right_signature_for_upload: false,
                left_signature_substitute_for_upload: false,
                right_signature_substitute_for_upload: false,

                registered_domain: 1,
            },

            barangay: {},
            barangayLoading: false,

            officials: [],
            officialsLoading: false,

            constituent: {},
            constituentLoading: false,

            template: {},
            templateLoading: false,

            downloadLoading: false,

            constituentUri: [
                '',
                'resident',
                'establishment',
                'building',
            ],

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

    async created()
    {
        window.scrollTo(0,0);

        await this.initialize();

        await this.loadBarangay();

        await this.loadOfficials();

        await this.loadConstituent();

        await this.loadTemplate();
    },

    computed:
    {
        ...mapGetters({
            accessUser: 'auth/accessUser',
            isLoading: 'appDocument/isLoading',
        }),

        isBarangay()
        {
            return this.accessUser.account_type.id == 2;
        },

        hasBarangay()
        {
            return Object.keys(this.barangay).length > 0;
        },

        hasTemplate()
        {
            return Object.keys(this.template).length > 0;
        },

        hasConstituent()
        {
            return Object.keys(this.constituent).length > 0;
        },
    },

    methods:
    {
        ...mapActions({
            store: 'appDocument/store',
        }),

        async submit(download = false)
        {
            this.errors = {};
            
            const response = await this.store({
                url: '/document',
                form: this.form,
            });

            if (response.status === 201)
            {
                Toast.success({
                    message: 'Document has been created.'
                });

                if (download)
                {
                    await this.download(response.data);
                }

                this.$router.push(`/documents/${response.data.slug.code}`);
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

        async download(document)
        {
            this.downloadLoading = true;

            const response = await Http.get(`/document/${document.slug.code}/download`);

            this.downloadLoading = false;

            if (response.status === 200)
            {
                Toast.success({
                    message: 'Document has been downloaded.'
                });

                window.open(response.data.path, '_blank').focus();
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

        async loadBarangay()
        {
            if (!this.$route.query.barangay) return false;

            this.barangayLoading = true;

            const response = await Http.get(`/document/barangay/${this.$route.query.barangay}`);

            this.barangayLoading = false;

            if (response.status == 200)
            {
                this.form.barangayCode = response.data.slug.code;
                
                this.barangay = response.data;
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
                let message = 'Barangay not found. Please try again.';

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

        async loadConstituent()
        {
            if (!this.$route.query.constituent) return false;
            
            this.constituentLoading = true;

            const response = await Http.get(`/document/${this.constituentUri[parseInt(this.$route.query.constituentType)-1]}/${this.$route.query.constituent}`);

            this.constituentLoading = false;

            if (response.status === 200)
            {
                this.form.constituentCode = response.data.slug.code;

                this.constituent = response.data;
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
                let message = 'Constituent not found. Please try again.';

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

        async loadTemplate()
        {
            if (!this.$route.query.template) return false;
            
            this.templateLoading = true;

            const response = await Http.get(`/document/barangay/${this.$route.query.barangay}/template/${this.$route.query.template}`);

            this.templateLoading = false;

            if (response.status === 200)
            {
                this.template = response.data;

                this.form.templateCode = response.data.slug.code;
                this.form.view = response.data.view;
                this.form.content = response.data.content;
                this.form.options = response.data.options;
                this.form.inputs = response.data.inputs;
                this.form.tables = response.data.tables;
                this.form.approvals = response.data.approvals;
                this.form.left_signature = response.data.left_signature;
                this.form.right_signature = response.data.right_signature;

                if (this.$route.query.constituentType == 2)
                {
                    this.form.content.res_cert_no = this.constituent.code;
                }

                this.form.content.barangay_id = this.barangay.code;
                this.form.content.issuance_date = Dater.rawToday();

                if (this.form.options.with_expiration_date)
                {
                    if (this.form.options.expiration_date.default == 'months')
                    {
                        this.form.content.expiration_date = Dater.addDays(
                            this.form.options.expiration_date.months * 30,
                            Dater.rawToday()
                        );
                    }
                    else if (this.form.options.expiration_date.default == 'specific')
                    {
                        this.form.content.expiration_date = this.form.options.expiration_date.specific;
                    }
                    else
                    {
                        this.form.content.expiration_date = Dater.addDays(
                            30,
                            Dater.rawToday()
                        );
                    }
                }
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
                let message = 'Template not found. Please try again.';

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

        async loadOfficials()
        {
            if (!this.$route.query.barangay) return false;

            this.officialsLoading = true;

            const response = await Http.get(`/document/barangay/${this.$route.query.barangay}/officials`);

            this.officialsLoading = false;

            if (response.status == 200)
            {
                this.officials = response.data.data;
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

        initialize()
        {
            if (this.$route.query.constituentType)
            {
                this.form.constituent_type_id = this.$route.query.constituentType;
            }

            this.form.registered_domain = process.env.APP_DOMAIN_REGISTRATION;
        },

        toggleModal(name, bool)
        {
            this[`${name}Modal`] = bool;
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },
    },

    watch:
    {
        'form.barangayCode'()
        {
            this.loadOfficials();
        }
    },
};
</script>
