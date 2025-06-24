<template>
    <div class="ap-margin-top">

        <ap-grid :gutter="'small'">
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                
                <form-component />

            </div>
            <div class="ap-width-1-1@s ap-width-2-3@m ap-width-2-3@l">

                <preview-component
                    v-if="!isLoading('edit')" />

                <div class="card card-body border-top border-primary border-0 border-4"
                    v-else>
                    <div class="ap-text-center">
                        <ap-loader
                            :size="'large'" />

                        <p class="ap-text-italic ap-margin-top">
                            LOADING DOCUMENT...
                        </p>
                    </div>
                    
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

    created()
    {
        window.scrollTo(0,0);

        this.loadForm();
    },

    computed:
    {
        ...mapGetters({
            form: 'appDocument/editForm',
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
            edit: 'appDocument/edit',
            update: 'appDocument/update',
        }),

        async loadForm()
        {
            const response = await this.edit(`/document/${this.$route.params.code}/edit`);

            if (response.status == 200)
            {
                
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

        async submit()
        {
            this.errors = {};
            
            const response = await this.update({
                url: `/document/${this.$route.params.code}`,
                form: this.form,
            });

            if (response.status === 200)
            {
                Toast.success({
                    message: 'Document has been updated.'
                });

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

        async loadOfficials()
        {
            if (this.isBarangay)
            {
                this.officialsLoading = true;

                const response = await Http.get(`/document/barangay/${this.form.barangayCode}/officials`);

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
            }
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
};
</script>
