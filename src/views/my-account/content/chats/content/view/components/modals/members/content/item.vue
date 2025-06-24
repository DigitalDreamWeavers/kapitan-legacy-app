<template>
    <li>
        <ap-grid :gutter="'small'"
            class="ap-margin-small-bottom">
            <div class="ap-width-expand@m">
                <ap-grid :gutter="'small'">
                    <div class="ap-width-fit-content">
                            <ap-avatar
                            :size="'small'"
                            :label="initial"
                            :src="photo" />
                    </div>
                    <div class="ap-width-expand">
                        <p class="ap-text-bold ap-margin-remove-top ap-margin-small-bottom">
                            {{ fullName }}
                        </p>
                    </div>
                </ap-grid>
            </div>
            <div class="ap-text-right@m">
                <ap-button
                    v-if="!destroyLoading"
                    :color="'danger'"
                    :size="'small'"
                    :outline="true"
                    :rounded="true"
                    @click="submit()">
                    <i class="ti-close"></i>
                </ap-button>
                <div class="ap-loader ap-loader-small"
                    v-else></div>
            </div>
        </ap-grid>
    </li>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import { Form, Toast } from '@/utils';

export default
{
    props:
    {
        item: Object,
    },

    data()
    {
        return {
            destroyLoading: false,
        };
    },

    computed:
    {
        ...mapGetters({
            chats: 'myAccountChat/items',
            members: 'myAccountChatMember/items',
        }),

        account()
        {
            return this.item.account;
        },

        fullName()
        {
            return `${this.account.first_name} ${this.account.last_name}`;
        },

        initial()
        {
            return `${this.account.first_name[0]}${this.account.last_name[0]}`;
        },

        photo()
        {
            return this.account.photo;
        },
    },

    methods:
    {
        ...mapActions({
            destroy: 'myAccountChatMember/destroy',
        }),

        async submit()
        {
            if (this.members.length == 1)
            {
                return Toast.error({
                    message: 'Chat room must have atleast 1 member.',
                });
            }

            this.destroyLoading = true;

            const response = await this.destroy({
                url: `/my-account/chat/${this.$route.query.chatCode}/member/${this.item.id}`,
                item: this.item
            });

            this.destroyLoading = false;

            if (response.status == 200)
            {
                const chat = this.chats.find(row => row.slug.code == this.$route.query.chatCode);

                if (chat)
                {
                    const member = chat.members.find(row => row.id == this.item.id);

                    if (member)
                    {
                        chat.members.splice(chat.members.indexOf(member), 1);
                    }
                    
                }

                Toast.success({
                    message: 'Account has been removed.'
                });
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
    },
};
</script>
