<template>
    <ap-modal
        :isOpen.sync="$parent.$data.updateModal"
        :isCenter="true">

        <ap-modal-body>
            <ap-modal-title>
                Update Attachment
            </ap-modal-title>

            <hr class="ap-margin-small-top">

            <div class="ap-margin-top">
                <form class="ap-form-stacked"
                    @submit.prevent="submit()">
                    <fieldset class="ap-fieldset">
                        <ap-input
                            type="text"
                            :readonly="isLoading('store')"
                            :label="'* Name of Attachment'"
                            :placeholder="'ex. BUSINESS PERMIT'"
                            :required="true"
                            v-model="form.name"
                            :error="hasError('name') ? errors.name[0] : ''"/>

                        <ap-input
                            type="text"
                            :readonly="isLoading('store')"
                            :label="'Description'"
                            :placeholder="'ex. BUSINESS PERMIT'"
                            v-model="form.description"
                            :error="hasError('description') ? errors.description[0] : ''"/>

                    </fieldset>

                    <div class="ap-margin ap-text-right">
                        <ap-button
                            v-if="!isLoading('update')"
                            type="button"
                            :color="'default'"
                            @click="closeModal()">
                            Cancel
                        </ap-button>

                        <ap-button
                            type="submit"
                            :color="'primary'"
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
            establishment: 'appEstablishment/selected',
            attachment: 'appEstablishmentAttachment/selected',
            isLoading: 'appEstablishmentAttachment/isLoading',
        }),
    },

    methods:
    {
        ...mapActions({
            update: 'appEstablishmentAttachment/update',
        }),

        async submit()
        {
            this.errors = {};
            
            const response = await this.update({
                url: `/establishment/${this.$route.params.code}/attachment/${this.attachment.id}`,
                form: this.form,
            });

            if (response.status === 200)
            {
                this.closeModal();

                Toast.success({
                    message: 'Attachment has been updated.'
                });

                this.initialize();

                this.closeModal();
            }
            else if (response.status === 422)
            {
                this.errors = response.data.errors;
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
        }
    }
};
</script>
