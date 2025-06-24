<template>
    <ap-modal
        :isOpen.sync="$parent.$data.confirmModal"
        :isCenter="true">

        <ap-modal-body>
            <ap-modal-title>
                Are you sure?
            </ap-modal-title>

            <hr class="ap-margin-small-top">

            <div class="ap-margin-top">
                <p>
                    You are about to verify that
                    <span class="ap-text-bold">{{fullName}}</span> is associated with the case <span class="ap-text-bold">{{caseNo}}</span>.
                </p>

                <p>Do you want to continue?</p>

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
            residentCase: 'appResidentCase/selected',
            isLoading: 'appResidentCase/isLoading',
            resident: 'appResident/selected',
        }),

        fullName()
        {
            return `${this.resident.last_name}, ${this.resident.first_name} ${this.resident.middle_name}`;
        },

        caseNo()
        {
            return this.residentCase.case.case_no;
        },
    },

    methods:
    {
        ...mapActions({
            update: 'appResidentCase/update',
        }),

        async submit()
        {
            this.errors = {};
            
            const response = await this.update({
                url: `/resident/${this.$route.params.code}/case/${this.residentCase.id}/confirm`,
                form: {},
            });

            if (response.status === 200)
            {
                this.closeModal();

                Toast.success({
                    message: 'Case has been updated.'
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
            this.$parent.toggleModal('confirm', false);
        },
    },
};
</script>
