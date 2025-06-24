<template>
    <div class="ap-animate ap-animate-fade-in ap-padding-small"
        style="border-right: 1px solid #E5E5E5">

        <header-component />

        <div class="ap-margin-top">
            <div v-if="!isLoading('index')"
                :class="{'ap-card-scroll': items.length > 10}">

                <ul class="ap-list ap-list-hover ap-list-divider"
                    v-if="items.length">
                    <item-component
                        v-for="(item, index) in items"
                        :key="index"
                        :item="item"/>
                </ul>
                <ap-card-empty
                    v-else
                    :label="emptyLabel"/>
            </div>

            <placeholder-component
                v-else
                v-for="index in 5"
                :key="index" />

            <div class="ap-margin-top ap-text-center"
                v-if="nextPage && !isLoading('index')">

                <ap-button
                    @click="onLoadMore()"
                    :color="'primary'"
                    :rounded="true"
                    :loading="isLoading('more')">
                    Load More
                </ap-button>
            </div>
        </div>

        <create-chat-modal />
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import { Socket } from '@/utils';

import HeaderComponent from './content/header';
import ItemComponent from './content/item';
import PlaceholderComponent from './content/placeholder';

import CreateChatModal from './components/modals/create-chat';

export default
{
    name: 'ListChat',

    components:
    {
        HeaderComponent,
        ItemComponent,
        PlaceholderComponent,
        CreateChatModal,
    },

    data()
    {
        return {
            createChatModal: false,
        };
    },

    created()
    {
        this.onLoad();

        Socket.setEvent(
            `my-account.conversation-list.${this.accessUser.slug.code}`,
            `.my-account.conversation-list.${this.accessUser.slug.code}`,
            response => {
                if (this.accessUser.slug.code != response.data.last_message.sender.slug.code)
                {
                    let chat = this.items.find(row => row.slug.code == response.data.slug.code);

                    if (chat)
                    {
                        chat.last_message = response.data.last_message;
                    }
                    else
                    {
                        this.items.unshift(response.data);
                    }
                }
            }
        );
    },

    destroyed()
    {
        this.unset();

        Socket.leaveChannel(`my-account.conversation-list.${this.accessUser.slug.code}`);
    },
    
    computed:
    {
        ...mapGetters({
            items: 'myAccountChat/items',
            isLoading: 'myAccountChat/isLoading',
            page: 'myAccountChat/page',
            accessUser: 'auth/accessUser',
        }),

        emptyLabel()
        {
            return Object.keys(this.$route.query).length > 0
                ? 'no search result'
                : 'no chats yet';
        },

        nextPage()
        {
            return this.page.nextPage
                ? this.page.nextPage.replace(
                    `${process.env.VUE_APP_API_URL}/${process.env.VUE_APP_API_VERSION}`,
                    '')
                : null;
        },
    },

    methods:
    {
        ...mapActions({
            load: 'myAccountChat/load',
            loadMore: 'myAccountChat/loadMore',
            unset: 'myAccountChat/unsetItems',
        }),

        async onLoad(search = null)
        {
            let url = `/my-account/chats`;

            if (search)
            {
                url += `?search=${search}`;
            }

            const response = await this.load(url);
        },

        async onLoadMore()
        {
            const response = await this.loadMore(this.nextPage);
        },

        toggleModal(name, bool)
        {
            this[`${name}Modal`] = bool;
        },
    },
};
</script>
