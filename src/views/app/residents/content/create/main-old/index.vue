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
                        v-if="hasError('resident_validation')">
                        <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                        {{errors.resident_validation[0]}}
                    </small>

                    <barangay-component />

                    <personal-component />

                    <emergency-component />

                    <other-component />

                    <photo-component ref="photoComponent" />

                    <fingerprint-component />

                </fieldset>

                
                <div class="ap-margin ap-text-right">
                    <router-link
                        v-if="!isLoading('store')"
                        class="ap-button ap-button-default ap-button-full-rounded ap-margin-small-right"
                        to="/residents">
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

        <left-thumbmark-modal />

        <right-thumbmark-modal />
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import { Form, Toast } from '@/utils';

import { FingerPrintAPI } from '@/utils/fingerprint';

import BarangayComponent from './content/barangay';
import PhotoComponent from './content/photo';
import PersonalComponent from './content/personal';
import OtherComponent from './content/other';
import EmergencyComponent from './content/emergency';
import FingerprintComponent from './content/fingerprint';

import PhotoModal from './components/modals/photo';
import LeftThumbmarkModal from './components/modals/left-thumbmark';
import RightThumbmarkModal from './components/modals/right-thumbmark';

export default
{
    name: 'Main',

    components:
    {
        BarangayComponent,
        PhotoComponent,
        PersonalComponent,
        OtherComponent,
        EmergencyComponent,
        FingerprintComponent,

        PhotoModal,
        LeftThumbmarkModal,
        RightThumbmarkModal,
    },

    data()
    {
        return {
            errors: {},

            photoModal: false,
            leftThumbmarkModal: false,
            rightThumbmarkModal: false,

            form:
            {
                resident_validation: true,
                province_id: '',
                city_id: '',
                barangay_id: '',
                barangay_purok_id: '',
                barangay_street_id: '',
                first_name: '',
                middle_name: '',
                last_name: '',
                suffix: '',
                gender: '',
                house_number: '',
                address: '',
                contact_no: '',
                email: '',
                place_of_birth: '',
                date_of_birth: '',
                civil_status: '',
                precinct_no: '',
                citizenship: '',
                religion: '',
                eligibility: '',
                blood_type: '',
                health_history: '',
                skills: '',
                pending: '',
                emergency_contact_name: '',
                emergency_contact_address: '',
                emergency_contact_no: '',
                photo: '',
                left_thumbmark: '',
                right_thumbmark: '',
            },

            province: {},
            city: {},
            barangay: {},

            reader: '',
        };
    },

    created()
    {
        window.scrollTo(0,0);

        this.load();

        this.initialize();
    },

    destroyed()
    {
        this.reader.stopAcquisition();
    },

    computed:
    {
        ...mapGetters({
            accessUser: 'auth/accessUser',
            isLoading: 'appResident/isLoading',
        }),

        isBarangay()
        {
            return this.accessUser.account_type.id == 2;
        },

        isDeviceConnected()
        {
            return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
        },
    },

    methods:
    {
        ...mapActions({
            store: 'appResident/store',
            loadProfile: 'myBarangay/loadProfile',
        }),

        async submit()
        {
            this.errors = {};

            let options = {
                format: 'png', 
                circle: false
            }

            await this.$refs.photoComponent.$refs.residentRef.result(options, (output) =>
            {
                this.form.photo = output;
            });
            
            const response = await this.store({
                url: '/resident',
                form: this.form,
            });

            if (response.status === 201)
            {
                Toast.success({
                    message: 'Resident has been created.'
                });

                this.$router.push(`/residents/${response.data.slug.code}`);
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
            this.reader = new FingerPrintAPI();

            this.reader.startAcquisition();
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
