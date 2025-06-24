<template>
    <router-link
        :to="`/my-account/chats?chatCode=${item.slug.code}`">
        <li
            class="ap-point"
            :class="selectedClass">
            <ap-grid :gutter="'small'">
                <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                    <div v-if="members.length">
                        <div v-if="members.length > 1">
                            <div class="ap-inline"
                                :data-tooltip="memberFullName(members[0])">
                                <ap-avatar
                                    :shape="'circle'"
                                    :label="memberInitial(members[0])"
                                    :src="memberPhoto(members[0])"/>
                            </div>
                            <div class="ap-inline"
                                :data-tooltip="tooltipMembers">
                                <ap-avatar
                                    :shape="'circle'"
                                    :label="`+${members.length - 1}`"
                                    :src="''" />
                            </div>
                        </div>
                        <div v-else-if="members.length == 1">
                            <div :data-tooltip="memberFullName(members[0])">
                                <ap-avatar
                                    :shape="'circle'"
                                    :label="memberInitial(members[0])"
                                    :src="memberPhoto(members[0])" />
                            </div>
                        </div>
                    </div>
                    <div v-else>
                        <ap-avatar
                            :shape="'circle'"
                            :label="'?'"
                            :src="''" />
                    </div>
                </div>
                <div class="ap-width-1-1@s ap-width-2-3@m ap-width-2-3@l">
                    <div v-if="members.length">
                        <div v-if="members.length > 1">
                            <p class="ap-margin-remove"
                                :class="{'ap-text-bold': $route.query.chatCode == item.slug.code}">
                                <span v-if="item.name.length > 30">
                                    {{item.name.substr(0, 30)}}...
                                </span>
                                <span v-else>
                                    {{item.name}}
                                </span>
                            </p>
                        </div>
                        <div v-else-if="members.length == 1">
                            <p class="ap-margin-remove"
                                :class="{'ap-text-bold': $route.query.chatCode == item.slug.code}">
                                {{titleSingleMember}}
                            </p>
                        </div>
                    </div>
                    <div v-else>
                        ?
                    </div>

                    <div class="ap-margin-xsmall-top"
                        v-if="lastMessage">
                        <small class="ap-text-italic"
                            :class="{'ap-text-bold': $route.query.chatCode == item.slug.code}">
                            <span v-if="displayMessage.length > 30">
                                {{displayMessage.substr(0, 30)}}...
                            </span>
                            <span v-else>
                                {{displayMessage}}
                            </span>
                        </small>
                        <div>
                            <small class="ap-text-italic"
                                style="font-size: 9px;"
                                :class="{'ap-text-bold': $route.query.chatCode == item.slug.code}">
                                <ap-moment :datetime="lastMessage.created_at" />
                            </small>
                        </div>
                    </div>
                    <div class="ap-margin-small-top"
                        v-else>
                        <small class="ap-text-italic"
                            :class="{'ap-text-bold': $route.query.chatCode == item.slug.code}">
                            No message yet
                        </small>
                    </div>
                </div>
            </ap-grid>
        </li>
        
    </router-link>
</template>

<script>
import { mapActions, mapGetters } from 'vuex';

import { Text, Dater } from '@/utils';

export default
{
    props:
    {
        item: Object,
    },

    computed:
    {
        ...mapGetters({
            accessUser: 'auth/accessUser',
            chat: 'myAccountChat/selected',
            selectedCode: 'myAccountChat/selectedCode',
        }),

        selectedClass()
        {
            return {
                'ap-card-selected': this.$route.query.chatCode == this.item.slug.code
            };
        },

        members()
        {
            return this.item.members;
        },

        lastMessage()
        {
            return this.item.last_message;
        },

        tooltipMembers()
        {
            let names = '';

            for(let i = 1; i<=this.members.length-1;i++)
            {
                names += `${this.memberFullName(this.members[i])} / `;
            }

            return names;
        },

        titleGroupMembers()
        {
            let names = '';

            for(let i = 0; i<=this.members.length-1;i++)
            {
                names += `${this.memberFullName(this.members[i])}`;

                if ((this.members.length - 1) > i)
                    names += ', ';
            }

            return names;
        },

        titleSingleMember()
        {
            return `${this.memberFullName(this.members[0])}`;
        },

        displayMessage()
        {
            let message = '';

            if (this.accessUser.slug.code == this.lastMessage.sender.slug.code)
            {
                message += 'You: ';
            }
            else
            {
                message += `${this.lastMessage.sender.first_name}: `;
            }

            message += this.lastMessage.message;

            return message;
        },
    },

    methods:
    {
        ...mapActions({
            selectCode: 'myAccountChat/selectCode',
        }),

        openModal(name)
        {
            this.$parent.$parent.$parent.toggleModal(name, true);
        },

        memberFullName(member)
        {
            return `${member.account.first_name} ${member.account.last_name}`;
        },

        memberInitial(member)
        {
            return `${member.account.first_name[0]}${member.account.last_name[0]}`;
        },

        memberPhoto(member)
        {
            return member.account.photo;
        },
    },
};
</script>
