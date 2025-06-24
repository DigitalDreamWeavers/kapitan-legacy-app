<template>
    <ap-modal
        :isOpen.sync="$parent.$data.deleteModal"
        :isCenter="true">

        <ap-modal-body>
            <ap-modal-title>
                Are you sure?
            </ap-modal-title>

            <hr class="ap-margin-small-top">

            <div class="ap-margin-top">
                <p>
                    You are about to delete
                    <span class="ap-text-bold">{{amount}}</span> payment.
                </p>

                <p>Do you want to continue?</p>

                <div class="ap-margin ap-text-right">
                    <ap-button
                        v-if="!isLoading('delete')"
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
                        :loading="isLoading('delete')">
                        Yes
                    </ap-button>
                </div>
            </div>
        </ap-modal-body>
    </ap-modal>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import { Form, Toast, Text } from '@/utils';

export default
{
    data()
    {
        return {
            errors: {},

            current_amount: 0,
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
            payment: 'adminInvoicePayment/selected',
            isLoading: 'adminInvoicePayment/isLoading',
        }),

        amount()
        {
            return Text.currency(this.payment.amount);
        },
    },

    methods:
    {
        ...mapActions({
            destroy: 'adminInvoicePayment/destroy',
        }),

        async submit()
        {
            this.errors = {};
            
            const response = await this.destroy({
                url: `/administration/invoice/${this.$route.params.code}/payment/${this.payment.id}`,
                item: this.payment,
            });

            if (response.status === 200)
            {
                this.calculateInvoice();

                this.closeModal();

                Toast.success({
                    message: 'Data has been deleted.'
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
            this.current_amount = this.payment.amount;
        },

        calculateInvoice()
        {
            let currentAmount = parseFloat(this.current_amount);

            this.invoice.total_payments = parseFloat(this.invoice.total_payments) - currentAmount;
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },

        closeModal()
        {
            this.$parent.toggleModal('delete', false);
        },
    },

    watch:
    {
        payment()
        {
            this.initialize();
        },
    },
};
</script>
