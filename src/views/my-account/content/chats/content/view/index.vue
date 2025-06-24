<template>
    <div class="ap-animate ap-animate-fade-in">

        <div v-if="hasChatCode">

            <members-component />

            <form-component />

            <conversations-component />

        </div>

        <ap-card-empty
            v-else
            :label="'No selected chat'" />


        <members-modal v-if="hasChat" />

        <update-name-modal v-if="hasChat" />
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import MembersComponent from './content/members';
import ConversationsComponent from './content/conversations';
import FormComponent from './content/form';

import MembersModal from './components/modals/members';
import UpdateNameModal from './components/modals/update-name';

export default
{
    name: 'ViewChat',

    components:
    {
        MembersComponent,
        ConversationsComponent,
        FormComponent,

        MembersModal,
        UpdateNameModal,
    },

    data()
    {
        return {
            membersModal: false,
            updateNameModal: false,
        };
    },

    created()
    {
        this.load();
    },

    computed:
    {
        ...mapGetters({
            selectedCode: 'myAccountChat/selectedCode',
            chat: 'myAccountChat/selected',
        }),

        hasChat()
        {
            return Object.keys(this.chat).length > 0;
        },

        hasChatCode()
        {
            return this.$route.query.chatCode;
        },
    },

    methods:
    {
        ...mapActions({
            show: 'myAccountChat/show',
        }),

        async load()
        {
            if (this.$route.query.chatCode)
                await this.show(`/my-account/chat/${this.$route.query.chatCode}`);
        },

        toggleModal(name, bool)
        {
            this[`${name}Modal`] = bool;
        },
    },

    watch:
    {
        $route()
        {
            this.load();
        },
    },
};
</script>
