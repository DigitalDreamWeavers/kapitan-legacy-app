<template>
    <div class="message-content-wrapper" >
        <div class="message"
            :class="messageClass">
            <div class="avatar avatar-sm"
                v-if="!isAccessUser"
                :data-tooltip="fullName">
                <ap-avatar
                    :size="'small'"
                    :shape="'circle'"
                    :label="initials"
                    :src="sender.photo" />
            </div>
            <div class="message-body">
                <message-component
                    v-for="(item, index) in item.messages"
                    :key="index"
                    :item="item" />
            </div>
        </div>
    </div>
</template>

<script>
import { mapGetters } from 'vuex';

import { Text, Dater } from '@/utils';

import MessageComponent from './components/message';

export default
{
    name: 'Item',

    components:
    {
        MessageComponent,
    },

    props:
    {
        item: Object,
    },

    computed:
    {
        ...mapGetters({
            messages: 'myAccountChatMessage/items',
            accessUser: 'auth/accessUser',
        }),

        sender()
        {
            return this.item.sender;
        },

        initials()
        {
            return Text.initials(
                this.sender.first_name,
                this.sender.last_name
            );
        },

        fullName()
        {
            return `${this.sender.first_name} ${this.sender.last_name}`;
        },

        isAccessUser()
        {
            return this.sender.slug.code === this.accessUser.slug.code;
        },

        messageClass()
        {
            return this.isAccessUser ? 'message-out' : 'message-in';
        },
    },
};
</script>
