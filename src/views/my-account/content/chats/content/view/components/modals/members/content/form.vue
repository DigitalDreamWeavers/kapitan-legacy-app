<template>
    <div class="ap-form-stacked">
        <ap-grid :gutter="'small'"
            class="ap-flex-middle">
            <div class="ap-width-expand">
                <ap-autocomplete
                    type="search"
                    :label="'Search an account'"
                    :loading="loading"
                    :isOpen.sync="autocompleteOpen"
                    :doneTyping="search"
                    :onSelect="select"
                    :items="result"
                    v-model="keyword"
                    :placeholder="'ex. JUAN'"/>
            </div>
            <div v-if="loading">
                <div class="ap-loader ap-loader-small ap-margin-small-bottom"></div>
            </div>
        </ap-grid>

        <small class="ap-text-bold ap-text-danger"
            v-if="hasError('accountCode')">
            <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
            {{errors.accountCode[0]}}
        </small>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import Http from '@/services';

import { Form, Toast } from '@/utils';

export default
{
    data()
    {
        return {
            errors: {},
            
            keyword: '',
            loading: false,
            autocompleteOpen: false,
            result: [],
        };
    },

    computed:
    {
        ...mapGetters({
            members: 'myAccountChatMember/items',
            isLoading: 'myAccountChatMember/isLoading',
            chats: 'myAccountChat/items',
        }),
    },

    methods:
    {
        ...mapActions({
            store: 'myAccountChatMember/customStore'
        }),

        async search(isFirst = false)
        {
            this.errors = {};

            this.loading = true;

            this.result = [];

            const response = await Http.get(`/my-account/chat/accounts?search=${this.keyword}`);

            this.loading = false;
            
            if (response.status === 200)
            {
                const items = [];

                if (response.data.data.length)
                {
                    response.data.data.forEach((row) =>
                    {
                        const item = {};
                        item.title = `${row.first_name} ${row.last_name}`;
                        item.data = row;
                        items.push(item);
                    });
                }

                this.result = items;

                this.autocompleteOpen = true;
            }
            else
            {
                console.error('No result');
            }
        },

        select(item)
        {
            this.errors = {};

            const data = item.data;

            this.keyword = `${data.first_name} ${data.last_name}`;

            const member = this.members.find(row => row.account.slug.code == data.slug.code);

            if (!member)
            {
                this.submit(data);
            }
            else
            {
                this.errors.accountCode = ['Selected account is already a member.'];
            }
        },

        async submit(data)
        {
            const response = await this.store({
                url: `/my-account/chat/${this.$route.query.chatCode}/member`,
                form:
                {
                    accountCode: data.slug.code
                }
            });

            if (response.status == 201)
            {
                Toast.success({
                    message: 'Account has been added.'
                });

                const chat = this.chats.find(row => row.slug.code == this.$route.query.chatCode);

                if (chat)
                {
                    chat.members.push(response.data);
                }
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

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },
    },
};
</script>
