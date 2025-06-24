<template>
    <div>
        <div v-if="!isLoading('index')">
            <div class="ap-margin-top ap-margin-bottom ap-animate ap-animate-fade-in"
                v-if="isTyping">
                <small class="ap-text-italic">
                    <i class="ti-comment ap-margin-xsmall-right"></i>
                    Someone is typing...
                </small>
            </div>
            <div class="conversations"
                v-if="messages.length">
                <div class="conversations-body">
                    <div class="conversations-content"
                        style="border-top: 1px solid #eee;">
                        <item-component
                            v-for="(item, index) in sortMessages"
                            :key="index"
                            :item="item"/>
                    </div>

                    <div class="ap-text-center ap-margin-top">
                        <ap-button
                            v-if="nextPage && !isLoading('index')"
                            :color="'primary'"
                            :text="true"
                            :loading="isLoading('more')"
                            @click="onLoadMore()">
                            Load previous comments
                        </ap-button>
                    </div>
                </div>
            </div>

            <ap-card-empty
                v-else
                class="ap-margin-top"
                :label="emptyLabel"/>
        </div>

        <div class="ap-margin-top ap-margin-left"
            v-else>
            <placeholder-component
                v-for="index in 5"
                :key="index" />
        </div>
    </div>

</template>

<script>
import { mapActions, mapGetters } from 'vuex';

import { Text, Dater, Socket } from '@/utils';

import ItemComponent from './content/item';
import PlaceholderComponent from './content/placeholder';

export default
{
    name: 'ChatMessages',

    components:
    {
        ItemComponent,
        PlaceholderComponent,
    },

    data()
    {
        return {
            currentCode: '',

            isTyping: false,
        };
    },

    created()
    {
        this.onLoad();

        this.setCurrentCode();
    },

    destroyed()
    {
        Socket.leaveChannel(`my-account.conversation-message.${this.currentCode}`);
    },

    computed:
    {
        ...mapGetters({
            chats: 'myAccountChat/items',
            messages: 'myAccountChatMessage/items',
            page: 'myAccountChatMessage/page',
            isLoading: 'myAccountChatMessage/isLoading',
            selectedCode: 'myAccountChat/selectedCode',
            accessUser: 'auth/accessUser',
        }),

        nextPage()
        {
            return this.page.nextPage
                ? this.page.nextPage.replace(
                    `${process.env.VUE_APP_API_URL}/${process.env.VUE_APP_API_VERSION}`,
                    '')
                : null;
        },

        emptyLabel()
        {
            return Object.keys(this.$route.query).length > 0
                ? 'no search result'
                : 'no messages yet';
        },

        sortMessages()
        {
            let data = [];

            this.messages.forEach((row, index) => {

                if (index && this.messages[index-1].sender.slug.code == row.sender.slug.code)
                {
                    data[data.length-1].messages.push(row);
                }
                else
                {
                    const content = {
                        sender: row.sender,
                        messages: [],
                    };

                    content.messages.push(row);

                    data.push(content);
                }

            });

            return data;
        },
    },

    methods:
    {
        ...mapActions({
            load: 'myAccountChatMessage/load',
            loadMore: 'myAccountChatMessage/loadMore',
            prepend: 'myAccountChatMessage/prepend',
        }),

        async onLoad()
        {
            const response = await this.load(`/my-account/chat/${this.$route.query.chatCode}/messages`);
        },

        async onLoadMore()
        {
            const response = await this.loadMore(this.nextPage);
        },

        setCurrentCode()
        {
            if (this.currentCode) Socket.leaveChannel(`my-account.conversation-message.${this.currentCode}`);

            this.currentCode = this.$route.query.chatCode;

            Socket.setEvent(
                `my-account.conversation-message.${this.currentCode}`,
                `.my-account.conversation-message.${this.currentCode}`,
                response => {
                    if (this.accessUser.slug.code != response.message.sender.slug.code)
                    {
                        this.prepend(response.message);
                    }
                }
            );

            // Socket.setEvent(
            //     `my-account.conversation-message.${this.currentCode}`,
            //     'client-typing',
            //     response => {
            //         console.log(response);
            //         this.isTyping = true;

            //         setTimeout(() => {
            //             this.isTyping = false;
            //         }, 600);
            //     }
            // );
        },
    },

    watch:
    {
        $route()
        {
            this.onLoad();

            this.setCurrentCode();
        },
    },
};
</script>
