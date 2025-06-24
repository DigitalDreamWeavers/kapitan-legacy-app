<template>
    <div class="ap-margin-auto ap-width-xxlarge ap-margin-top">

        <div class="card card-body ap-padding border-top border-primary border-0 border-4">
            <div>
                <label class="ap-text-bold">Fill-out the form appropriately.</label>
            </div>
            
            <form class="ap-form-stacked ap-margin-top"
                @submit.prevent="submit()">
                <fieldset class="ap-fieldset">

                    <div>
                        <p class="ap-text-bold ap-text-primary ap-margin-remove">
                            BARANGAY REGISTRATION
                        </p>

                        <hr>
                        
                        <ap-grid
                            :gutter="'small'"
                            class="ap-margin-top">
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <ap-input
                                    v-if="!isLoading('edit')"
                                    type="text"
                                    :disabled="true"
                                    :label="'* Province'"
                                    :value="form.province.name" />
                                <div v-else>
                                    <label class="ap-form-label ap-text-bold">
                                        * Province
                                    </label>
                                    <ap-placeholder
                                        :size="'medium'"/>
                                </div>
                            </div>
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <ap-input
                                    v-if="!isLoading('edit')"
                                    type="text"
                                    :disabled="true"
                                    :label="'* City'"
                                    :value="form.city.name" />
                                <div v-else>
                                    <label class="ap-form-label ap-text-bold">
                                        * City
                                    </label>
                                    <ap-placeholder
                                        :size="'medium'"/>
                                </div>
                            </div>
                        </ap-grid>

                        <ap-input
                            v-if="!isLoading('edit')"
                            type="text"
                            :disabled="true"
                            :label="'* Barangay'"
                            :value="form.barangay.name" />
                        <div v-else>
                            <label class="ap-form-label ap-text-bold">
                                * Barangay
                            </label>
                            <ap-placeholder
                                :size="'medium'"/>
                        </div>
                    </div>

                    <div class="ap-margin-medium-top">
                        <p class="ap-text-bold ap-text-primary">
                            DOCUMENT DETAILS
                        </p>

                        <hr>

                        <ap-grid :gutter="'small'">
                            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                                <ap-input
                                    v-if="!isLoading('edit')"
                                    type="text"
                                    :readonly="isLoading('update')"
                                    :label="'* Display Province Name'"
                                    :placeholder="'ex. ZAMBALES'"
                                    v-model="form.province_name"
                                    :error="hasError('province_name') ? errors.province_name[0] : ''"/>
                                <div v-else>
                                    <label class="ap-form-label ap-text-bold">
                                        * Display Province Name
                                    </label>
                                    <ap-placeholder
                                        :size="'medium'"/>
                                </div>
                            </div>
                            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                                <ap-input
                                    v-if="!isLoading('edit')"
                                    type="text"
                                    :readonly="isLoading('update')"
                                    :label="'* Display City Name'"
                                    :placeholder="'ex. CITY OF OLONGAPO'"
                                    v-model="form.city_name"
                                    :error="hasError('city_name') ? errors.city_name[0] : ''"/>
                                <div v-else>
                                    <label class="ap-form-label ap-text-bold">
                                        * Display City Name
                                    </label>
                                    <ap-placeholder
                                        :size="'medium'"/>
                                </div>
                            </div>
                            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                                <ap-input
                                    v-if="!isLoading('edit')"
                                    type="text"
                                    :readonly="isLoading('update')"
                                    :label="'* Display Barangay Name'"
                                    :placeholder="'ex. SANTA RITA'"
                                    v-model="form.barangay_name"
                                    :error="hasError('barangay_name') ? errors.barangay_name[0] : ''"/>
                                <div v-else>
                                    <label class="ap-form-label ap-text-bold">
                                        * Display Barangay Name
                                    </label>
                                    <ap-placeholder
                                        :size="'medium'"/>
                                </div>
                            </div>
                        </ap-grid>

                        <ap-grid
                            :gutter="'small'"
                            class="ap-margin-top">
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <ap-input
                                    v-if="!isLoading('edit')"
                                    type="number"
                                    :readonly="isLoading('update')"
                                    :label="'Start Term (Year)'"
                                    :placeholder="'ex. 2020'"
                                    v-model="form.start_term"
                                    :error="hasError('start_term') ? errors.start_term[0] : ''"/>
                                <div v-else>
                                    <label class="ap-form-label ap-text-bold">
                                        Start Term (Year)
                                    </label>
                                    <ap-placeholder
                                        :size="'medium'"/>
                                </div>
                            </div>
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <ap-input
                                    v-if="!isLoading('edit')"
                                    type="number"
                                    :readonly="isLoading('update')"
                                    :label="'End Term (Year)'"
                                    :placeholder="'ex. 2021'"
                                    v-model="form.end_term"
                                    :error="hasError('end_term') ? errors.end_term[0] : ''"/>
                                <div v-else>
                                    <label class="ap-form-label ap-text-bold">
                                        End Term (Year)
                                    </label>
                                    <ap-placeholder
                                        :size="'medium'"/>
                                </div>
                            </div>
                        </ap-grid>

                        <ap-input
                            v-if="!isLoading('edit')"
                            class="ap-margin-small-top"
                            type="text"
                            :readonly="isLoading('update')"
                            :label="'Address'"
                            :placeholder="'ex. 107 Fendler St. East Tapinac, Olongapo City'"
                            v-model="form.address"
                            :error="hasError('address') ? errors.address[0] : ''"/>
                        <div v-else>
                            <label class="ap-form-label ap-text-bold">
                                Address
                            </label>
                            <ap-placeholder
                                :size="'medium'"/>
                        </div>

                        <ap-input
                            v-if="!isLoading('edit')"
                            type="text"
                            :readonly="isLoading('update')"
                            :label="'Contact No.'"
                            :placeholder="'ex. 09XXXXXXXXX'"
                            v-model="form.contact_no"
                            :error="hasError('contact_no') ? errors.contact_no[0] : ''"/>
                        <div v-else>
                            <label class="ap-form-label ap-text-bold">
                                Contact No.
                            </label>
                            <ap-placeholder
                                :size="'medium'"/>
                        </div>

                        <div class="ap-margin-top">
                            <label class="ap-text-bold ap-form-label"
                                :class="{ 'ap-text-danger': hasError('tagline')}">
                                Tagline
                            </label>
                            <textarea
                                v-if="!isLoading('edit')"
                                class="ap-textarea ap-textarea-message"
                                :readonly="isLoading('update')"
                                :placeholder="'ex. Bawal Ang Tamad Sa Olongapo'"
                                cols="20"
                                rows="5"
                                v-model="form.tagline">
                            </textarea>
                            <ap-placeholder
                                v-else
                                :size="'medium'"/>

                            <small class="ap-text-bold ap-text-danger"
                                v-if="hasError('tagline')">
                                <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                                {{errors.tagline[0]}}
                            </small>
                        </div>
                    </div>

                </fieldset>

                
                <div class="ap-margin ap-text-right"
                    v-if="!isLoading('edit')">
                    <router-link
                        v-if="!isLoading('update')"
                        class="ap-button ap-button-default ap-button-full-rounded ap-margin-small-right"
                        :to="`/administration/barangays/${$route.params.code}`">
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

import { Form, Toast } from '@/utils';

export default
{
    name: 'Main',

    data()
    {
        return {
            errors: {},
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
            form: 'adminBarangay/editForm',
            isLoading: 'adminBarangay/isLoading',
        }),
    },

    methods:
    {
        ...mapActions({
            load: 'adminBarangay/edit',
            update: 'adminBarangay/update',
        }),

        async submit()
        {
            this.errors = {};
            
            const response = await this.update({
                url: `/administration/barangay/${this.$route.params.code}`,
                form: this.form,
            });

            if (response.status === 200)
            {
                Toast.success({
                    message: 'Barangay has been updated.'
                });

                this.$router.push(`/administration/barangays/${this.$route.params.code}`);
            }
            else if (response.status === 422)
            {
                this.errors = response.data.errors;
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
            await this.load(`/administration/barangay/${this.$route.params.code}/edit`);
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },
    },
}
</script>
