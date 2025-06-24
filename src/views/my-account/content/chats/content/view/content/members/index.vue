<template>
    <div class="ap-animate ap-animate-fade-in">
        <ap-grid :gutter="'small'">
            <div class="ap-width-expand@m">
                <ap-grid :gutter="'small'">
                    <div class="ap-width-fit-content">
                        <div v-if="!isLoading('index')">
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
                            <ap-placeholder
                                class="ap-placeholder-image-circle"
                                :type="'image'"
                                :width="'48px'"
                                :height="'48px'" />
                        </div>
                    </div>
                    <div class="ap-width-expand">
                        <div v-if="!isLoading('index')">
                            <div v-if="members.length">
                                <div v-if="members.length > 1">
                                    <h4 class="ap-text-bold ap-margin-remove-bottom ap-margin-small-top">
                                        {{this.chat.name}}
                                    </h4>
                                </div>
                                <div v-else-if="members.length == 1">
                                    <h4 class="ap-text-bold ap-margin-remove-bottom ap-margin-small-top">
                                        {{titleSingleMember}}
                                    </h4>
                                </div>
                            </div>
                            <div v-else>
                                ?
                            </div>
                        </div>
                        <div v-else>
                            <ap-placeholder
                                :size="'medium'" />
                            <ap-placeholder
                                class="ap-margin-xsmall-top"
                                :size="'small'"
                                :width="'80%'" />
                        </div>
                    </div>
                </ap-grid>
            </div>
            <div class="ap-text-right@m"
                v-if="!isLoading('index')">
                <ap-button
                    v-show="members.length > 1"
                    class="ap-margin-xsmall-right"
                    data-tooltip="Update Chat Name"
                    :size="'small'"
                    :color="'secondary'"
                    :outline="true"
                    :rounded="true"
                    @click="openModal('updateName')">
                    <i class="lni lni-pencil"></i>
                </ap-button>

                <ap-button
                    data-tooltip="Members"
                    :size="'small'"
                    :color="'primary'"
                    :outline="true"
                    :rounded="true"
                    @click="openModal('members')">
                    <i class="ti-user"></i>
                </ap-button>
            </div>
        </ap-grid>

        <hr>
    </div>
</template>

<script>
import { mapActions, mapGetters } from 'vuex';

export default
{
    created()
    {
        this.loadMembers();
    },

    computed:
    {
        ...mapGetters({
            members: 'myAccountChatMember/items',
            isLoading: 'myAccountChatMember/isLoading',
            selectedCode: 'myAccountChat/selectedCode',
            chat: 'myAccountChat/selected',
        }),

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

        tooltipMembers()
        {
            let names = '';

            for(let i = 1; i<=this.members.length-1;i++)
            {
                names += `${this.memberFullName(this.members[i])} / `;
            }

            return names;
        },
    },

    methods:
    {
        ...mapActions({
            load: 'myAccountChatMember/load',
        }),

        async loadMembers()
        {
            const response = await this.load(`/my-account/chat/${this.$route.query.chatCode}/members`);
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

        openModal(name)
        {
            this.$parent.toggleModal(name, true);
        },
    },

    watch:
    {
        $route()
        {
            this.loadMembers();
        },
    },
};
</script>
