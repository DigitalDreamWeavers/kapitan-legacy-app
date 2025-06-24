<template>
    <ap-modal
        :isOpen.sync="$parent.$data.membersModal"
        :isCenter="true">

        <ap-modal-body>
            <ap-modal-title>
                <i class="ti-user ap-margin-right"></i>
                Members
            </ap-modal-title>

            <hr class="ap-margin-small-top">

            <div class="ap-margin-top ap-form-stacked">

                <form-component />
                
                <div class="ap-margin-top"
                    v-if="!isLoading('index')">
                    <ul class="ap-list ap-list-divider-bottom"
                        v-if="members.length">
                        <item-component
                            v-for="(item,index) in members"
                            :key="index"
                            :item="item" />
                        <li v-if="isLoading('store')">
                            <ap-grid :gutter="'small'"
                                class="ap-margin-small-bottom">
                                <div class="ap-width-fit-content">
                                    <ap-placeholder
                                        class="ap-placeholder-image-circle"
                                        :type="'image'"
                                        :width="'32px'"
                                        :height="'32px'" />
                                </div>
                                <div class="ap-width-expand">
                                    <ap-placeholder
                                        :size="'medium'" />
                                </div>
                            </ap-grid>
                        </li>
                    </ul>
                    <div v-else>
                        <p class="ap-text-bold ap-text-italic ap-margin-remove">
                            No members
                        </p>
                    </div>
                </div>
            </div>

            <div class="ap-margin-top ap-text-right">
                <ap-button
                    type="button"
                    class="ap-margin-small-right"
                    :rounded="true"
                    @click="closeModal()">
                    Close
                </ap-button>
            </div>
        </ap-modal-body>
    </ap-modal>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import Http from '@/services';

import { Form, Toast } from '@/utils';

import FormComponent from './content/form';
import ItemComponent from './content/item';

export default
{
    components:
    {
        FormComponent,
        ItemComponent,
    },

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
            chat: 'myAccountChat/selected',
            chats: 'myAccountChat/items',
        }),
    },

    methods:
    {
        ...mapActions({
            store: 'myAccountChatMember/store',
            destroy: 'myAccountChatMember/destroy',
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
                this.storeMember(data);
            }
            else
            {
                this.errors.accountCode = ['Selected account is already a member.'];
            }
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },

        closeModal()
        {
            this.$parent.toggleModal('members', false);
        },
    },
};
</script>
