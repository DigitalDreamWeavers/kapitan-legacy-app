<template>
    <ap-modal
        :isOpen.sync="$parent.$data.updateNameModal"
        :isCenter="true">

        <ap-modal-body>
            <ap-modal-title>
                Update Chat Name
            </ap-modal-title>

            <hr class="ap-margin-small-top">

            <div class="ap-margin-top">
                <form class="ap-form-stacked" @submit.prevent="submit()">
                    <fieldset class="ap-fieldset">

                    <ap-input
                        type="text"
                        :required="true"
                        :readonly="isLoading('update')"
                        :label="'* Name'"
                        v-model="form.name"
                        placeholder="ex. JUAN"
                        :error="hasError('name') ? errors.name[0] : ''"/>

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
                            :loading="isLoading('update')"
                            >Submit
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
            chat: 'myAccountChat/selected',
            chats: 'myAccountChat/items',
            isLoading: 'myAccountChat/isLoading',
        }),
    },

    methods:
    {
        ...mapActions({
            update: 'myAccountChat/update',
        }),

        async submit()
        {
            this.errors = {};
            
            const response = await this.update({
                url: `/my-account/chat/${this.$route.query.chatCode}/name`,
                form: this.form,
            });

            if (response.status === 200)
            {
                const chat = this.chats.find(row => row.slug.code == this.$route.query.chatCode);

                if (chat)
                {
                    chat.name = response.data.name;
                }
                
                this.initialize();

                this.closeModal();

                Toast.success({
                    message: 'Chat name has been changed.'
                });
            }
            else if (response.status === 422)
            {
                this.errors = response.data.errors;
            }
            else
            {
                Toast.error({
                    message: 'Something went wrong. Please try again.',
                });
            }
        },

        initialize()
        {
            this.form.name = this.chat.name;
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },

        closeModal()
        {
            this.$parent.toggleModal('updateName', false);
        },
    },
};
</script>
