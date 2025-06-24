<template>
    <ap-modal
        :isOpen.sync="$parent.$data.downloadModal"
        :isCenter="true">

        <ap-modal-body>
            <ap-modal-title>
                Download Document
            </ap-modal-title>

            <hr class="ap-margin-small-top">

            <div class="ap-margin-top">
                <p>
                    You are about to download
                    <span class="ap-text-bold">{{document.code}}</span> document of <span class="ap-text-bold">{{constituentName}}</span>.
                </p>

                <p>Do you want to continue?</p>

                <div class="ap-margin ap-text-right">
                    <ap-button
                        v-if="!submitLoading"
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
                        :loading="submitLoading">
                        Yes
                    </ap-button>
                </div>
            </div>
        </ap-modal-body>
    </ap-modal>
</template>

<script>
import { mapGetters } from 'vuex';

import Http from '@/services';

import { Form, Toast } from '@/utils';

export default
{
    data()
    {
        return {
            errors: {},

            submitLoading: false,
        };
    },

    computed:
    {
        ...mapGetters({
            document: 'appDocument/selected',
        }),

        constituent()
        {
            return this.document.constituent;
        },

        constituentName()
        {
            if (this.document.constituent_type.id == 2)
            {
                return `${this.constituent.last_name}, ${this.constituent.first_name} ${this.constituent.middle_name ? this.constituent.middle_name : ''}`;
            }
            else if (this.document.constituent_type.id == 3)
            {
                return `${this.constituent.owner_name}`;
            }
            else if (this.document.constituent_type.id == 4)
            {
                return `${this.constituent.owner_name}`;
            }
            else
            {
                return this.document.constituent_type.name;
            }
        },
    },

    methods:
    {
        async submit()
        {
            this.errors = {};

            this.submitLoading = true;
            
            const response = await Http.get(`/document/${this.document.slug.code}/download`);

            this.submitLoading = false;

            if (response.status === 200)
            {
                this.closeModal();

                Toast.success({
                    message: 'Document has been downloaded.'
                });

                window.open(response.data.path, '_blank').focus();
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
            this.$parent.toggleModal('download', false);
        },
    },
};
</script>
