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

                    <div class="ap-card ap-card-body ap-card-default ap-card-small">
                        <h6 class="ap-margin-remove ap-text-primary">
                            <i class="lni lni-user ap-margin-right"></i> PERSONAL INFORMATION AND PHOTO
                        </h6>

                        <hr>

                        <ap-grid>
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">

                                <personal-component />

                            </div>

                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">

                                <photo-component ref="photoComponent" />

                            </div>

                        </ap-grid>
                    </div>

                    <div class="accordion ap-margin-top" id="form-accordion">

                        <!-- <div class="accordion-item">
                            <h2 class="accordion-header" id="form-primary">
                                <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapse-form-primary" aria-expanded="true" aria-controls="collapse-form-primary">

                                    <span :class="{ 'ap-text-danger ap-margin-right': checkErrors([
                                        'first_name',
                                        'middle_name',
                                        'last_name',
                                        'gender',
                                        'date_of_birth',
                                        'photo',
                                        'contact_no',
                                    ]) }">
                                        <i class="lni lni-user ap-margin-right"></i> PERSONAL INFORMATION AND PHOTO
                                    </span>
                                    <small class="ap-text-danger ap-text-italic"
                                        style="font-size: 11px;"
                                        v-if="checkErrors([
                                        'first_name',
                                        'middle_name',
                                        'last_name',
                                        'gender',
                                        'date_of_birth',
                                        'photo',
                                        'contact_no',
                                    ])">
                                        (Form contains remarks)
                                    </small>

                                </button>
                            </h2>
                            <div id="collapse-form-primary" class="accordion-collapse collapse show" aria-labelledby="form-primary" data-bs-parent="#form-accordion" style="">
                                <div class="accordion-body">

                                    <ap-grid>
                                        <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">

                                            <personal-component />

                                        </div>

                                        <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">

                                            <photo-component ref="photoComponent" />

                                        </div>

                                    </ap-grid>

                                </div>
                            </div>
                        </div> -->

                        <div class="accordion-item">
                            <h2 class="accordion-header" id="form-current-address">
                                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse-form-current-address" aria-expanded="false" aria-controls="collapse-form-current-address">

                                    <span :class="{ 'ap-text-danger ap-margin-right': checkErrors([
                                        'house_number',
                                        'barangay_purok_id',
                                        'barangay_street_id',
                                    ]) }">
                                        <i class="lni lni-user ap-margin-right"></i> CURRENT ADDRESS
                                    </span>
                                    <small class="ap-text-danger ap-text-italic"
                                        style="font-size: 11px;"
                                        v-if="checkErrors([
                                        'house_number',
                                        'barangay_purok_id',
                                        'barangay_street_id',
                                    ])">
                                        (Form contains remarks)
                                    </small>

                                </button>
                            </h2>
                            <div id="collapse-form-current-address" class="accordion-collapse collapse collapsed" aria-labelledby="form-current-address" data-bs-parent="#form-accordion" style="">
                                <div class="accordion-body">

                                    <address-component />

                                </div>
                            </div>
                        </div>

                        <div class="accordion-item">
                            <h2 class="accordion-header" id="form-other-information">
                                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse-form-other-information" aria-expanded="false" aria-controls="collapse-form-other-information">

                                    <span :class="{ 'ap-text-danger ap-margin-right': checkErrors([
                                        'civil_status',
                                        'place_of_birth',
                                        'email',
                                        'precinct_no',
                                        'citizenship',
                                        'religion',
                                        'health_history',
                                        'skills',
                                        'pending',
                                        'organ_donor'
                                    ]) }">
                                        <i class="lni lni-user ap-margin-right"></i> OTHER INFORMATION
                                    </span>
                                    <small class="ap-text-danger ap-text-italic"
                                        style="font-size: 11px;"
                                        v-if="checkErrors([
                                        'civil_status',
                                        'place_of_birth',
                                        'email',
                                        'precinct_no',
                                        'citizenship',
                                        'religion',
                                        'health_history',
                                        'skills',
                                        'pending',
                                        'organ_donor'
                                    ])">
                                        (Form contains remarks)
                                    </small>

                                </button>
                            </h2>
                            <div id="collapse-form-other-information" class="accordion-collapse collapse collapsed" aria-labelledby="form-other-information" data-bs-parent="#form-accordion" style="">
                                <div class="accordion-body">

                                    <other-component />

                                </div>
                            </div>
                        </div>

                        <div class="accordion-item">
                            <h2 class="accordion-header" id="form-education">
                                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse-form-education" aria-expanded="false" aria-controls="collapse-form-education">

                                    <span :class="{ 'ap-text-danger ap-margin-right': checkErrors([
                                        'primary_school',
                                        'primary_year_graduated',
                                        'secondary_school',
                                        'secondary_course',
                                        'secondary_year_graduated',
                                        'tertiary_school',
                                        'tertiary_course',
                                        'tertiary_year_graduated',
                                        'other_school',
                                        'other_course',
                                        'other_year_graduated',
                                    ]) }">
                                        <i class="lni lni-user ap-margin-right"></i> EDUCATIONAL ATTAINMENT
                                    </span>
                                    <small class="ap-text-danger ap-text-italic"
                                        style="font-size: 11px;"
                                        v-if="checkErrors([
                                        'primary_school',
                                        'primary_year_graduated',
                                        'secondary_school',
                                        'secondary_course',
                                        'secondary_year_graduated',
                                        'tertiary_school',
                                        'tertiary_course',
                                        'tertiary_year_graduated',
                                        'other_school',
                                        'other_course',
                                        'other_year_graduated',
                                    ])">
                                        (Form contains remarks)
                                    </small>

                                </button>
                            </h2>
                            <div id="collapse-form-education" class="accordion-collapse collapse collapsed" aria-labelledby="form-education" data-bs-parent="#form-accordion" style="">
                                <div class="accordion-body">

                                    <education-component />

                                </div>
                            </div>
                        </div>

                        <div class="accordion-item">
                            <h2 class="accordion-header" id="form-work">
                                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse-form-work" aria-expanded="false" aria-controls="collapse-form-work">

                                    <span :class="{ 'ap-text-danger ap-margin-right': checkErrors([
                                        'work_experiences',
                                    ]) }">
                                        <i class="lni lni-user ap-margin-right"></i> WORK EXPERIENCES
                                    </span>
                                    <small class="ap-text-danger ap-text-italic"
                                        style="font-size: 11px;"
                                        v-if="checkErrors([
                                        'work_experiences',
                                    ])">
                                        (Form contains remarks)
                                    </small>

                                </button>
                            </h2>
                            <div id="collapse-form-work" class="accordion-collapse collapse collapsed" aria-labelledby="form-work" data-bs-parent="#form-accordion" style="">
                                <div class="accordion-body">

                                    <work-component />

                                </div>
                            </div>
                        </div>

                        <div class="accordion-item">
                            <h2 class="accordion-header" id="form-government">
                                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse-form-government" aria-expanded="false" aria-controls="collapse-form-government">

                                    <span :class="{ 'ap-text-danger ap-margin-right': checkErrors([
                                        'gsis_sss_no',
                                        'philhealth_no',
                                        'pagibig_no',
                                        'tin_no',
                                        'voters_no',
                                    ]) }">
                                        <i class="lni lni-user ap-margin-right"></i> GOVERNMENT RELATED INFO
                                    </span>
                                    <small class="ap-text-danger ap-text-italic"
                                        style="font-size: 11px;"
                                        v-if="checkErrors([
                                        'gsis_sss_no',
                                        'philhealth_no',
                                        'pagibig_no',
                                        'tin_no',
                                        'voters_no',
                                    ])">
                                        (Form contains remarks)
                                    </small>

                                </button>
                            </h2>
                            <div id="collapse-form-government" class="accordion-collapse collapse collapsed" aria-labelledby="form-government" data-bs-parent="#form-accordion" style="">
                                <div class="accordion-body">

                                    <government-component />

                                </div>
                            </div>
                        </div>

                        <div class="accordion-item">
                            <h2 class="accordion-header" id="form-emergency">
                                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse-form-emergency" aria-expanded="false" aria-controls="collapse-form-emergency">

                                    <span :class="{ 'ap-text-danger ap-margin-right': checkErrors([
                                        'emergency_contact_name',
                                        'emergency_contact_no',
                                        'emergency_contact_address'
                                    ]) }">
                                        <i class="lni lni-user ap-margin-right"></i> IN CASE OF EMERGENCY
                                    </span>
                                    <small class="ap-text-danger ap-text-italic"
                                        style="font-size: 11px;"
                                        v-if="checkErrors([
                                        'emergency_contact_name',
                                        'emergency_contact_no',
                                        'emergency_contact_address'
                                    ])">
                                        (Form contains remarks)
                                    </small>

                                </button>
                            </h2>
                            <div id="collapse-form-emergency" class="accordion-collapse collapse collapsed" aria-labelledby="form-emergency" data-bs-parent="#form-accordion" style="">
                                <div class="accordion-body">

                                    <emergency-component />

                                </div>
                            </div>
                        </div>

                        <div class="accordion-item">
                            <h2 class="accordion-header" id="form-fingerprint">
                                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse-form-fingerprint" aria-expanded="false" aria-controls="collapse-form-fingerprint">

                                    <span :class="{ 'ap-text-danger ap-margin-right': checkErrors([
                                        'emergency_contact_name',
                                        'emergency_contact_no',
                                        'emergency_contact_address'
                                    ]) }">
                                        <i class="lni lni-user ap-margin-right"></i> LEFT & RIGHT THUMBMARK
                                    </span>
                                    <small class="ap-text-danger ap-text-italic"
                                        style="font-size: 11px;"
                                        v-if="checkErrors([
                                        'emergency_contact_name',
                                        'emergency_contact_no',
                                        'emergency_contact_address'
                                    ])">
                                        (Form contains remarks)
                                    </small>

                                </button>
                            </h2>
                            <div id="collapse-form-fingerprint" class="accordion-collapse collapse collapsed" aria-labelledby="form-fingerprint" data-bs-parent="#form-accordion" style="">
                                <div class="accordion-body">

                                    <fingerprint-component />

                                </div>
                            </div>
                        </div>

                    </div>

                </fieldset>

                
                <div class="ap-margin-top ap-text-right">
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

        <!-- <left-thumbmark-modal /> -->

        <!-- <right-thumbmark-modal /> -->

        <manage-document-modal v-if="hasCheckingResident" />


    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import { Form, Toast } from '@/utils';

import { FingerPrintAPI } from '@/utils/fingerprint';

import BarangayComponent from './content/barangay';
import PersonalComponent from './content/personal';
import PhotoComponent from './content/photo';
import AddressComponent from './content/address';
import OtherComponent from './content/other';
import EmergencyComponent from './content/emergency';
import FingerprintComponent from './content/fingerprint';
import GovernmentComponent from './content/government';
import EducationComponent from './content/education';
import WorkComponent from './content/work';

import PhotoModal from './components/modals/photo';
import LeftThumbmarkModal from './components/modals/left-thumbmark';
import RightThumbmarkModal from './components/modals/right-thumbmark';
import ManageDocumentModal from './components/modals/manage-document';

export default
{
    name: 'Main',

    components:
    {
        BarangayComponent,
        PhotoComponent,
        PersonalComponent,
        AddressComponent,
        OtherComponent,
        EmergencyComponent,
        FingerprintComponent,
        GovernmentComponent,
        EducationComponent,
        WorkComponent,

        PhotoModal,
        LeftThumbmarkModal,
        RightThumbmarkModal,
        ManageDocumentModal,
    },

    data()
    {
        return {
            errors: {},

            photoModal: false,
            leftThumbmarkModal: false,
            rightThumbmarkModal: false,
            manageDocumentModal: false,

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
                is_household: 0,
                resident_type: '',
                precinct_no: '',
                citizenship: '',
                religion: '',
                eligibility: '',
                blood_type: '',
                health_history: '',
                skills: '',
                pending: '',
                gsis_sss_no: '',
                philhealth_no: '',
                pagibig_no: '',
                tin_no: '',
                voters_no: '',
                organ_donor: 'NO',
                primary_school: '',
                primary_year_graduated: '',
                secondary_school: '',
                secondary_course: '',
                secondary_year_graduated: '',
                tertiary_school: '',
                tertiary_course: '',
                tertiary_year_graduated: '',
                other_school: '',
                other_course: '',
                other_year_graduated: '',
                work_status: '',
                work_experiences: [],
                barangay_position: '',
                barangay_start_date: '',
                barangay_end_date: '',
                emergency_contact_name: '',
                emergency_contact_address: '',
                emergency_contact_no: '',
                photo: '',
                left_thumbmark: '',
                right_thumbmark: '',
                registered_domain: 1,
            },

            province: {},
            city: {},
            barangay: {},

            reader: '',

            changedPhoto: false,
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
            checkingResident: 'appResident/checkingResident',
        }),

        isBarangay()
        {
            return this.accessUser.account_type.id == 2;
        },

        isDeviceConnected()
        {
            return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
        },

        hasCheckingResident()
        {
            return Object.keys(this.checkingResident).length > 0;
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

            if (this.changedPhoto)
            {
                await this.$refs.photoComponent.$refs.residentRef.result({
                    format: 'png', 
                    circle: false
                }, (output) =>
                {
                    this.form.photo = output;
                });
            }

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

            this.form.registered_domain = process.env.APP_DOMAIN_REGISTRATION;
        },

        checkErrors(names)
        {
            let checking = false;

            names.forEach(name => {
                if (this.hasError(name)) checking = true;
            });

            return checking;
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
