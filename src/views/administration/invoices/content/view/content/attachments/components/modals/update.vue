<template>
    <ap-modal
        :isOpen.sync="$parent.$data.updateModal"
        :isCenter="true">

        <ap-modal-body>
            <ap-modal-title>
                Update Attachment
            </ap-modal-title>

            <hr class="ap-margin-small-top">

            <form class="ap-form-stacked"
                @submit.prevent="submit()">

                <fieldset class="ap-fieldset">
                    <div class="ap-text-center">
                        <p class="ap-text-bold ap-text-underline">
                            BILLING
                        </p>

                        <h4>
                            {{invoice.invoice_no}}
                        </h4>
                    </div>

                    <div class="ap-margin-top">
                        <ap-grid :gutter="'small'">
                            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                                <div class="ap-margin">
                                    <label class="ap-form-label ap-text-bold"
                                        :class="{ 'ap-text-danger': hasError(`attachment_type`)}">
                                        * Type of Attachment
                                    </label>
                                    <select class="ap-select"
                                        v-model="form.attachment_type"
                                        required="true">
                                        <option :value="''" disabled>-- select type --</option>
                                        <option :value="1">OTHER ATTACHMENT</option>
                                        <option :value="2">RECEIPT/PAYMENT ATTACHMENT</option>
                                    </select>

                                    <small class="ap-text-bold vh-text-danger"
                                        v-if="hasError(`attachment_type`)">
                                        {{errors[`attachment_type`][0]}}
                                    </small>
                                </div>
                            </div>
                            <div class="ap-width-1-1@s ap-width-2-3@m ap-width-2-3@l">
                                <ap-input
                                    type="text"
                                    :required="true"
                                    :readonly="isLoading('update')"
                                    :label="'* Name of Attachment'"
                                    :placeholder="'ex. BARANGAY CHEQUE PAYMENT'"
                                    v-model="form.name"
                                    :error="hasError('name') ? errors.name[0] : ''"/>
                            </div>
                        </ap-grid>

                        <ap-input
                            type="text"
                            :readonly="isLoading('update')"
                            :label="'Description'"
                            :placeholder="'ex. BARANGAY CHEQUE PAYMENT'"
                            v-model="form.description"
                            :error="hasError('description') ? errors.description[0] : ''"/>
                    </div>
                </fieldset>

                <div class="ap-margin ap-text-right">
                    <ap-button
                        v-if="!isLoading('update')"
                        type="button"
                        class="ap-margin-small-right"
                        :rounded="true"
                        @click="closeModal()">
                        Cancel
                    </ap-button>
                    <ap-button
                        type="submit"
                        :color="'primary'"
                        :rounded="true"
                        :loading="isLoading('update')">
                        Submit
                    </ap-button>
                </div>
            </form>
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
                attachment_type: '',
                name: '',
                description: '',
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
            invoice: 'adminInvoice/selected',
            attachment: 'adminInvoiceAttachment/selected',
            isLoading: 'adminInvoiceAttachment/isLoading',
        }),
    },

    methods:
    {
        ...mapActions({
            update: 'adminInvoiceAttachment/update',
        }),

        async submit()
        {
            this.errors = {};
            
            const response = await this.update({
                url: `/administration/invoice/${this.$route.params.code}/attachment/${this.attachment.id}`,
                form: this.form,
            });

            if (response.status === 200)
            {
                this.initialize();

                this.closeModal();

                Toast.success({
                    message: 'Attachment has been updated.'
                });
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

        initialize()
        {
            this.form.attachment_type = this.attachment.attachment_type.id;
            this.form.name = this.attachment.name;
            this.form.description = this.attachment.description;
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
        attachment()
        {
            this.initialize();
        },
    },
};
</script>
