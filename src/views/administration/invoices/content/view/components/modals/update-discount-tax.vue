<template>
    <ap-modal
        :isOpen.sync="$parent.$data.updateDiscountTaxModal"
        :isCenter="true">

        <ap-modal-body>
            <ap-modal-title>
                Update Discount
            </ap-modal-title>

            <hr class="ap-margin-small-top">

            <div class="ap-margin-top">
                <div class="ap-text-center">
                    <p class="ap-text-bold ap-text-underline">
                        BILLING
                    </p>

                    <h4>
                        {{invoice.invoice_no}}
                    </h4>
                </div>
    
                <div class="ap-margin-top ap-form-stacked">
                    <ap-input
                        type="number"
                        step=".01"
                        :readonly="isLoading('update')"
                        :label="'Wholesale Discount'"
                        :placeholder="'ex. 0'"
                        v-model="form.discount"
                        :error="hasError('discount') ? errors.discount[0] : ''"/>

                    <div class="ap-margin-small-top">
                        <label class="ap-form-label ap-text-bold"
                            :class="{ 'ap-text-danger': hasError('remarks') }">
                            Other Remarks
                        </label>

                        <textarea
                            cols="30"
                            rows="5"
                            class="ap-textarea ap-textarea-message"
                            placeholder="enter your remarks here..."
                            v-model="form.remarks">
                        </textarea>

                        <small class="ap-text-bold ap-text-danger"
                            v-if="hasError('remarks')">
                            {{errors.remarks[0]}}
                        </small>
                    </div>
                </div>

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
                        type="button"
                        @click="submit()"
                        :color="'primary'"
                        :rounded="true"
                        :loading="isLoading('update')">
                        Submit
                    </ap-button>
                </div>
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
                discount: 0,
                tax: 0,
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
            isLoading: 'adminInvoice/isLoading',
        }),
    },

    methods:
    {
        ...mapActions({
            update: 'adminInvoice/update',
        }),

        async submit()
        {
            this.errors = {};
            
            const response = await this.update({
                url: `/administration/invoice/${this.$route.params.code}/discount-tax`,
                form: this.form,
            });

            if (response.status === 200)
            {
                this.initialize();

                this.closeModal();

                Toast.success({
                    message: 'Billing has been updated.'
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
            this.form.discount = this.invoice.discount;
            this.form.tax = this.invoice.tax;
            this.form.remarks = this.invoice.remarks;
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },

        closeModal()
        {
            this.$parent.toggleModal('updateDiscountTax', false);
        },
    },

    watch:
    {
        invoice()
        {
            this.initialize();
        },
    },
};
</script>
