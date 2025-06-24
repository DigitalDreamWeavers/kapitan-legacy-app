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
                <div class="ap-text-center">
                    <p class="ap-text-bold ap-text-underline">
                        BILLING NO.
                    </p>

                    <h4>
                        {{invoice.invoice_no}}
                    </h4>
                </div>
                <p>
                    You are about to delete
                    <span class="ap-text-bold">{{inclusion.name}}</span> amounting to <span class="ap-text-bold">{{amount}}</span>.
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
            current_discount: 0,
            current_tax: 0,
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
            inclusion: 'adminInvoiceInclusion/selected',
            isLoading: 'adminInvoiceInclusion/isLoading',
        }),

        amount()
        {
            let less = parseFloat(this.inclusion.discount) + parseFloat(this.inclusion.tax);

            let amount = parseFloat(this.inclusion.amount);

            return Text.currency(amount - less);
        },
    },

    methods:
    {
        ...mapActions({
            destroy: 'adminInvoiceInclusion/destroy',
        }),

        async submit()
        {
            this.errors = {};
            
            const response = await this.destroy({
                url: `/administration/invoice/${this.$route.params.code}/inclusion/${this.inclusion.id}`,
                item: this.inclusion,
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
            this.current_amount = this.inclusion.amount;
            this.current_discount = this.inclusion.discount;
            this.current_tax = this.inclusion.tax;
        },

        calculateInvoice()
        {
            let amount = parseFloat(this.current_amount);
            let less = parseFloat(this.current_discount) + parseFloat(this.current_tax);
            let total = amount - less;

            this.invoice.total_inclusions = parseFloat(this.invoice.total_inclusions) - total;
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
        inclusion()
        {
            this.initialize();
        },
    },
};
</script>
