<template>
    <ap-modal
        :isOpen.sync="$parent.$data.deleteAttachmentModal"
        :isCenter="true">

        <ap-modal-body>
            <ap-modal-title>
                Are you sure?
            </ap-modal-title>

            <hr class="ap-margin-small-top">

            <div class="ap-margin-top">
                <p>
                    You are about to delete
                    <span class="ap-text-bold">{{attachment.name}} ({{billing.invoice_no}})</span> attachment.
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

import { Form, Toast } from '@/utils';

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
            billing: 'myBarangayBilling/selected',
            attachment: 'myBarangayBillingAttachment/selected',
            isLoading: 'myBarangayBillingAttachment/isLoading',
        }),
    },

    methods:
    {
        ...mapActions({
            destroy: 'myBarangayBillingAttachment/destroy',
        }),

        async submit()
        {
            this.errors = {};
            
            const response = await this.destroy({
                url: `/my-barangay/billing/${this.billing.slug.code}/attachment/${this.attachment.id}`,
                item: this.attachment,
            });

            if (response.status === 200)
            {
                this.closeModal();

                Toast.success({
                    message: 'Attacment has been deleted.'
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

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },

        closeModal()
        {
            this.$parent.toggleModal('deleteAttachment', false);
        },
    },
};
</script>
