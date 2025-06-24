<template>
    <div class="ap-margin-auto ap-width-xxlarge ap-margin-top">

        <div class="card card-body ap-padding border-top border-primary border-0 border-4">
            <div>
                <label>Fill-out the form appropriately.</label>
            </div>

            <div>
                <small class="ap-text-italic">
                    <span class="ap-text-bold">Note:</span> Asterisk (*) inputs are needed to be filled-out.
                </small>
            </div>

            <form class="ap-form-stacked ap-margin-top"
                @submit.prevent="submit()">

                <fieldset class="ap-fieldset">

                    <small class="ap-text-bold ap-text-danger"
                        v-if="hasError('establishment_validation')">
                        <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                        {{errors.establishment_validation[0]}}
                    </small>

                    <barangay-component />

                    <business-component />

                    <owner-component />

                    <photo-component ref="photoComponent" />

                </fieldset>

                
                <div class="ap-margin ap-text-right">
                    <router-link
                        v-if="!isLoading('store')"
                        class="ap-button ap-button-default ap-button-full-rounded ap-margin-small-right"
                        to="/establishments">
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

        <photo-modal />
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import { Form, Toast } from '@/utils';

import BarangayComponent from './content/barangay';
import BusinessComponent from './content/business';
import OwnerComponent from './content/owner';
import PhotoComponent from './content/photo';

import PhotoModal from './components/modals/photo';

export default
{
    name: 'Main',

    components:
    {
        BarangayComponent,
        BusinessComponent,
        OwnerComponent,
        PhotoComponent,

        PhotoModal,
    },

    data()
    {
        return {
            errors: {},

            form:
            {
                establishment_validation: true,
                province_id: '',
                city_id: '',
                barangay_id: '',
                barangay_purok_id: '',
                barangay_street_id: '',
                barangay_business_type_id: '',
                name: '',
                type: '',
                contact_no: '',
                email: '',
                owner_name: '',
                owner_contact_no: '',
                owner_email: '',
                owner_address: '',
                owner_photo: '',
                registered_domain: 1,
            },

            province: {},
            city: {},
            barangay: {},

            photoModal: false,
        };
    },

    created()
    {
        window.scrollTo(0,0);

        this.load();
        
        this.initialize();
    },

    computed:
    {
        ...mapGetters({
            accessUser: 'auth/accessUser',
            isLoading: 'appEstablishment/isLoading',
        }),

        isBarangay()
        {
            return this.accessUser.account_type.id == 2;
        },
    },

    methods:
    {
        ...mapActions({
            store: 'appEstablishment/store',
            loadProfile: 'myBarangay/loadProfile',
        }),

        async submit()
        {
            this.errors = {};

            let options = {
                format: 'png', 
                circle: false
            }

            await this.$refs.photoComponent.$refs.establishmentRef.result(options, (output) =>
            {
                this.form.owner_photo = output;
            });
            
            const response = await this.store({
                url: '/establishment',
                form: this.form,
            });

            if (response.status === 201)
            {
                Toast.success({
                    message: 'Establishment has been created.'
                });

                this.$router.push(`/establishments/${response.data.slug.code}`);
            }
            else if (response.status === 422)
            {
                window.scrollTo(0,0);

                this.errors = response.data.errors;

                Toast.error({
                    message: 'Form Validation: Kindly double check your form.'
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

        async load()
        {
            if (this.isBarangay)
            {
                const response = await this.loadProfile(`/my-barangay/address`);

                if (response.status == 200)
                {
                    this.form.province_id = response.data.province.prov_code;
                    this.form.city_id = response.data.city.city_code;
                    this.form.barangay_id = response.data.barangay.id;

                    this.province = response.data.province;
                    this.city = response.data.city;
                    this.barangay = response.data.barangay;
                }
            }
        },

        initialize()
        {
            this.form.registered_domain = process.env.APP_DOMAIN_REGISTRATION;
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },

        toggleModal(name, bool)
        {
            this[`${name}Modal`] = bool;
        },
    },
}
</script>
