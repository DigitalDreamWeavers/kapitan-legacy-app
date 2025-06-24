<template>
    <ap-modal
        :isOpen.sync="$parent.$data.createChatModal"
        :isCenter="true">

        <ap-modal-body>
            <ap-modal-title>
                Create Chat Room
            </ap-modal-title>

            <hr class="ap-margin-small-top">

            <div class="ap-margin-top">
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
                        v-if="hasError('accounts')">
                        <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                        {{errors.accounts[0]}}
                    </small>
                </div>

                <div v-if="form.accounts.length">
                    <div class="ap-inline ap-margin-xsmall-right"
                        v-for="(item, index) in form.accounts"
                        :key="index">
                        <div class="ap-badge ap-badge-primary ap-flex-middle">
                            <div>
                                <span class="ap-text-bold" style="font-size: 12px;">
                                    {{item.data.first_name}} {{item.data.last_name}}
                                </span>
                            </div>
                            <div class="ap-margin-small-left">
                                <a class="ap-link-reset ap-point"
                                    @click="remove(index)">
                                    <i class="lni lni-times"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="ap-margin-small-top" v-else>
                    <p class="ap-text-italic">No selected accounts yet</p>
                </div>
            </div>

            <div class="ap-margin ap-text-right">
                <ap-button
                    v-if="!isLoading('store')"
                    class="ap-margin-xsmall-right"
                    :color="'default'"
                    :rounded="true"
                    @click="closeModal()">
                    Cancel
                </ap-button>
                <ap-button
                    :color="'primary'"
                    :rounded="true"
                    :loading="isLoading('store')"
                    @click="submit()">
                    Submit
                </ap-button>
            </div>
        </ap-modal-body>
    </ap-modal>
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

            form:
            {
                accounts: [],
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
            chats: 'myAccountChat/items',
            isLoading: 'myAccountChat/isLoading',
        }),
    },

    methods:
    {
        ...mapActions({
            store: 'myAccountChat/store',
        }),

        async submit()
        {
            this.errors = {};
            
            const response = await this.store({
                url: '/my-account/chat',
                form: this.form,
            });

            if (response.status === 201)
            {
                this.$router.push(`/my-account/chats?chatCode=${response.data.slug.code}`);

                this.closeModal();

                Toast.success({
                    message: 'Chat room has been created.'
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

            const member = this.form.accounts.find(row => row.code == data.slug.code);

            if (!member)
            {
                this.form.accounts.unshift({
                    data: data,
                    code: data.slug.code
                })
            }
            else
            {
                Toast.error({
                    message: 'Account is already selected.'
                });
            }
        },

        remove(index)
        {
            this.form.accounts.splice(index, 1);
        },

        initialize()
        {
            this.form.accounts = [];
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },

        closeModal()
        {
            this.$parent.toggleModal('createChat', false);
        },
    },
};
</script>
