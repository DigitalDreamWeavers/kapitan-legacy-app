<template>
    <ap-modal
        :isOpen.sync="$parent.$data.updateModal"
        :isCenter="true">

        <ap-modal-body>
            <ap-modal-title>
                Update Barangay Profile
            </ap-modal-title>

            <hr class="ap-margin-small-top">

            <div class="ap-margin-top">
                <form class="ap-form-stacked"
                    @submit.prevent="submit()">
                    <fieldset class="ap-fieldset">

                        <ap-grid :gutter="'small'">
                            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                                <ap-input
                                    type="text"
                                    :readonly="isLoading('update')"
                                    :label="'* Display Province Name'"
                                    :placeholder="'ex. ZAMBALES'"
                                    v-model="form.province_name"
                                    :error="hasError('province_name') ? errors.province_name[0] : ''"/>
                            </div>
                            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                                <ap-input
                                    type="text"
                                    :readonly="isLoading('update')"
                                    :label="'* Display City Name'"
                                    :placeholder="'ex. CITY OF OLONGAPO'"
                                    v-model="form.city_name"
                                    :error="hasError('city_name') ? errors.city_name[0] : ''"/>
                            </div>
                            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                                <ap-input
                                    type="text"
                                    :readonly="isLoading('update')"
                                    :label="'* Display Barangay Name'"
                                    :placeholder="'ex. SANTA RITA'"
                                    v-model="form.barangay_name"
                                    :error="hasError('barangay_name') ? errors.barangay_name[0] : ''"/>
                            </div>
                        </ap-grid>

                        <ap-grid
                            :gutter="'small'">
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <ap-input
                                    type="number"
                                    :readonly="isLoading('update')"
                                    :label="'Start Term (Year)'"
                                    :placeholder="'ex. 2020'"
                                    v-model="form.start_term"
                                    :error="hasError('start_term') ? errors.start_term[0] : ''"/>
                            </div>
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <ap-input
                                    type="number"
                                    :readonly="isLoading('update')"
                                    :label="'End Term (Year)'"
                                    :placeholder="'ex. 2021'"
                                    v-model="form.end_term"
                                    :error="hasError('end_term') ? errors.end_term[0] : ''"/>
                            </div>
                        </ap-grid>

                        <ap-input
                            class="ap-margin-small-top"
                            type="text"
                            :readonly="isLoading('update')"
                            :label="'Address'"
                            :placeholder="'ex. 107 Fendler St. East Tapinac, Olongapo City'"
                            v-model="form.address"
                            :error="hasError('address') ? errors.address[0] : ''"/>

                        <ap-input
                            type="text"
                            :readonly="isLoading('update')"
                            :label="'Contact No.'"
                            :placeholder="'ex. 09XXXXXXXXX'"
                            v-model="form.contact_no"
                            :error="hasError('contact_no') ? errors.contact_no[0] : ''"/>

                        
                        <div class="ap-margin-top">
                            <label class="ap-text-bold ap-form-label"
                                :class="{ 'ap-text-danger': hasError('tagline')}">
                                Tagline
                            </label>
                            <textarea
                                class="ap-textarea ap-textarea-message"
                                :readonly="isLoading('update')"
                                :placeholder="'ex. Bawal Ang Tamad Sa Olongapo'"
                                cols="20"
                                rows="5"
                                v-model="form.tagline">
                            </textarea>
                            <small class="ap-text-bold ap-text-danger"
                                v-if="hasError('tagline')">
                                <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                                {{errors.tagline[0]}}
                            </small>
                        </div>

                    </fieldset>

                    
                    <div class="ap-margin ap-text-right">
                        <ap-button
                            v-if="!isLoading('update')"
                            type="button"
                            class="ap-margin-small-right"
                            @click="closeModal()">
                            Cancel
                        </ap-button>
                        <ap-button
                            type="submit"
                            :color="'primary'"
                            :outline="false"
                            :loading="isLoading('update')">
                            Submit
                        </ap-button>
                    </div>
                </form>
            </div>
        </ap-modal-body>
    </ap-modal>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import { Form, Toast } from '@/utils';

export default
{
    data()
    {
        return {
            errors: {},

            form:
            {
                province_name: '',
                barangay_name: '',
                city_name: '',
                start_term: '',
                end_term: '',
                address: '',
                contact_no: '',
                tagline: '',
            },
        };
    },

    created()
    {
        this.initialize();
    },

    computed:
    {
        ...mapGetters({
            profile: 'myBarangay/selected',
            isLoading: 'myBarangay/isLoading',
        }),
    },

    methods:
    {
        ...mapActions({
            update: 'myBarangay/update',
        }),

        async submit()
        {
            this.errors = {};
            
            const response = await this.update({
                url: `/my-barangay`,
                form: this.form,
            });

            if (response.status === 200)
            {
                this.closeModal();

                Toast.success({
                    message: 'Profile has been updated.'
                });
            }
            else if (response.status === 422)
            {
                this.errors = response.data.errors;

                Toast.error({
                    message: 'Kindly double check your form.'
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

        initialize()
        {
            this.form.province_name = this.profile.province_name;
            this.form.city_name = this.profile.city_name;
            this.form.barangay_name = this.profile.barangay_name;
            this.form.start_term = this.profile.start_term;
            this.form.end_term = this.profile.end_term;
            this.form.contact_no = this.profile.contact_no;
            this.form.address = this.profile.address;
            this.form.tagline = this.profile.tagline;
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },

        closeModal()
        {
            this.$parent.toggleModal('update', false);
        },
    },

    watch:
    {
        profile()
        {
            this.initialize();
        },
    },
};
</script>
