<template>
    <ap-modal
        :isOpen.sync="$parent.$data.viewModal"
        :isCenter="true">

        <ap-modal-body>
            <ap-modal-title>
                View {{attachment.name}}
            </ap-modal-title>

            <hr class="ap-margin-small-top">

            <div class="ap-margin-top">

                <div class="ap-text-center">
                    <p class="ap-text-bold ap-text-underline ap-margin-remove-bottom">
                        BILLING NO.
                    </p>

                    <h4 class="ap-margin-remove-top">
                        {{invoice.invoice_no}}
                    </h4>
                </div>

                <div class="vh-text-center">
                    <img :src="attachment.path.compress" :alt="attachment.name" style="width: 100%;">
                </div>

                <div class="ap-margin ap-text-right">
                    <ap-button
                        type="button"
                        class="ap-margin-small-right"
                        :rounded="true"
                        @click="closeModal()">
                        Close
                    </ap-button>
                </div>
            </div>
        </ap-modal-body>
    </ap-modal>
</template>

<script>
import { mapGetters } from 'vuex';

export default
{
    data()
    {
        return {
            errors: {},
        };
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
        closeModal()
        {
            this.$parent.toggleModal('view', false);
        },
    },
};
</script>
