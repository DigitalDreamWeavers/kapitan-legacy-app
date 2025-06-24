<template>
    <ap-modal
        :isOpen.sync="$parent.$data.sendEmergencyMessageModal"
        :isCenter="true">

        <ap-modal-body>
            <ap-modal-title>
                Send Message to EMERGENCY CONTACT
            </ap-modal-title>

            <hr class="ap-margin-small-top">

            <div class="ap-margin-top">
                
                <ap-grid :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            RECIPIENT:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l ap-text-right@m">
                        <p class="ap-text-bold ap-margin-remove"
                            v-if="!contactLoading">
                            {{contact.emergency_name}}
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'" />
                    </div>
                </ap-grid>
                <ap-grid :gutter="'small'"
                    class="ap-margin-remove-top">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            MOBILE NUMBER:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l ap-text-right@m">
                        <p class="ap-text-bold ap-margin-remove"
                            v-if="!contactLoading">
                            <span v-if="contact.emergency_mobile_number">
                                {{contact.emergency_mobile_number}}
                            </span>
                            <span v-else
                                class="ap-text-italic">
                                No mobile number
                            </span>
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'" />
                    </div>
                </ap-grid>

                <form class="ap-form-stacked ap-margin-top"
                    @submit.prevent="submit()">
                    <fieldset class="ap-fieldset">
                        <small class="ap-text-bold">
                            MESSAGE:
                        </small>

                        <div class="ap-margin-top"
                            v-if="!contactLoading">
                            <div v-if="contact.emergency_mobile_number">
                                <p>
                                    {{smsSetting.header_name}}
                                </p>
                                <textarea
                                    class="ap-textarea ap-textarea-message"
                                    cols="30"
                                    rows="10"
                                    autofocus
                                    :placeholder="'type your message here...'"
                                    v-model="form.message">
                                </textarea>
                                <div class="ap-text-right">
                                    <small class="ap-text-muted"
                                        style="font-size: 11px;">
                                        Character count : {{charLength}} / {{smsSetting.max_char}}
                                    </small>
                                </div>
                                
                                <div class="ap-margin-xsmall-top">
                                    <small class="ap-text-bold ap-text-danger"
                                        v-if="hasError('message')">
                                        {{errors.message[0]}}
                                    </small>
                                </div>
                                <div class="ap-margin-xsmall-top">
                                    <small class="ap-text-bold ap-text-danger"
                                        v-if="hasError('mobile_number')">
                                        {{errors.mobile_number[0]}}
                                    </small>
                                </div>
                                
                            </div>
                            <div v-else
                                class="ap-text-center">
                                <p class="ap-text-italic">
                                    Sorry, you cannot send a message to the recipient without a mobile number.
                                </p>
                            </div>
                        </div>
                        <div class="ap-margin-top ap-text-center"
                            v-else>

                            <ap-loader
                                :size="'large'" />
                        </div>

                    </fieldset>
                    
                    <div class="ap-margin ap-text-right"
                        v-if="!contactLoading">
                        <ap-button
                            v-if="!submitLoading"
                            type="button"
                            class="ap-margin-small-right"
                            :rounded="true"
                            @click="closeModal()">
                            Cancel
                        </ap-button>
                        <ap-button
                            v-if="contact.emergency_mobile_number"
                            type="submit"
                            :rounded="true"
                            :color="'primary'"
                            :loading="submitLoading">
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

import Http from '@/services';

import { Form, Toast, Dater } from '@/utils';

export default
{
    data()
    {
        return {
            errors: {},

            contact: {},
            contactLoading: false,

            submitLoading: false,

            form:
            {
                mobile_number: '',
                sms_type: 2,
                transaction_date: '',
                transaction_type: 1,
                scheduled_date: '',
                scheduled_time: '',
                message: '',
                source: 'RESIDENT',
                registered_domain: 1,
            },
        };
    },

    created()
    {
        this.load();

        this.initialize();
    },

    computed:
    {
        ...mapGetters({
            resident: 'appResident/selected',
            isLoading: 'appResident/isLoading',
            accessUser: 'auth/accessUser'
        }),

        isBarangay()
        {
            return this.accessUser.account_type.id == 2;
        },

        barangay()
        {
            return this.accessUser.barangay_profile;
        },

        smsSetting()
        {
            if (this.isBarangay)
                return this.barangay.sms_setting;

            return {
                header_name: '',
                footer_name: ''
            };
        },

        fullName()
        {
            return `${this.resident.first_name} ${this.resident.last_name}`;
        },

        charLength()
        {
            let headerName = this.smsSetting.header_name;
            
            return headerName.length + this.form.message.length;
        },

        sendEmergencyMessageModal()
        {
            return this.$parent.$data.sendEmergencyMessageModal;
        },
    },

    methods:
    {
        async submit()
        {
            this.errors = {};

            this.submitLoading = true;
            
            const response = await Http.post(
                `/my-barangay/sms/send`,
                this.form
            );

            this.submitLoading = false;

            if (response.status === 201)
            {
                if (this.isBarangay)
                {
                    this.barangay.sms_credit = parseFloat(this.barangay.sms_credit) - parseFloat(response.data.possible_amount);
                }
                
                Toast.success({
                    message: `${response.data.code} SMS has been sent.`,
                });

                this.initialize();

                this.closeModal();
            }
            else if (response.status === 422)
            {
                this.errors = response.data.errors;

                Toast.error({
                    message: 'Kindly double check your form.',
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
            this.contactLoading = true;

            const response = await Http.get(`/resident/${this.resident.slug.code}/contact`);

            this.contactLoading = false;

            if (response.status == 200)
            {
                this.contact = response.data;

                this.form.mobile_number = this.contact.emergency_mobile_number;

                this.form.message = `Attention: ${this.contact.emergency_name}\n`;
            }
        },

        initialize()
        {
            this.form.mobile_number = '';
            this.form.sms_type = 2;
            this.form.transaction_date = Dater.rawToday();
            this.form.transaction_type = 1;
            this.form.scheduled_date = Dater.rawToday();
            this.form.scheduled_time = Dater.rawTime('H:i');
            this.form.message = '';
            this.form.registered_domain = process.env.APP_DOMAIN_REGISTRATION;
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },

        closeModal()
        {
            this.$parent.toggleModal('sendEmergencyMessage', false);
        },
    },

    watch:
    {
        sendEmergencyMessageModal(val)
        {
            if (val)
            {
                this.initialize();

                this.load();
            }
        },
    },
};
</script>
