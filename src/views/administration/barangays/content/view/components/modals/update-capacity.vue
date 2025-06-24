<template>
    <ap-modal
        :isOpen.sync="$parent.$data.updateCapacityModal"
        :isCenter="true">

        <ap-modal-body>
            <ap-modal-title>
                Update Server Capacity
            </ap-modal-title>

            <hr class="ap-margin-small-top">

            <div class="ap-margin-top">
                <form class="ap-form-stacked"
                    @submit.prevent="submit()">
                    <fieldset class="ap-fieldset">
                        <ap-input
                            type="number"
                            :required="true"
                            step=".01"
                            :readonly="isLoading('store')"
                            :label="'* Capacity (GB)'"
                            :placeholder="'ex. 0'"
                            v-model="form.capacity"
                            :error="hasError('capacity') ? errors.capacity[0] : ''"/>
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
                            type="button"
                            @click="submit()"
                            :color="'primary'"
                            :rounded="true"
                            :loading="isLoading('update')">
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

import { Form, Toast } from '@/utils';

export default
{
    data()
    {
        return {
            errors: {},

            form:
            {
                capacity: 0,
            }
        };
    },

    created()
    {
        this.initialize();
    },

    computed:
    {
        ...mapGetters({
            barangay: 'adminBarangay/selected',
            isLoading: 'adminBarangay/isLoading',
        }),
    },

    methods:
    {
        ...mapActions({
            update: 'adminBarangay/update',
        }),

        async submit()
        {
            this.errors = {};
            
            const response = await this.update({
                url: `/administration/barangay/${this.$route.params.code}/server`,
                form: this.form,
            });

            if (response.status === 200)
            {
                this.closeModal();

                Toast.success({
                    message: 'Data has been updated.'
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
            this.form.capacity = this.barangay.server_capacity / 1000000;
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },

        closeModal()
        {
            this.$parent.toggleModal('updateCapacity', false);
        },
    },
};
</script>
