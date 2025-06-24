<template>
    <div>
        <ap-grid
            :gutter="'small'">
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">

                <profile-component />

            </div>
            <div class="ap-width-1-1@s ap-width-2-3@m ap-width-2-3@l">

                <message-component />

                <recipients-component />

            </div>
        </ap-grid>

        <pending-status-modal v-if="hasSmsTransaction" />

        <approve-status-modal v-if="hasSmsTransaction" />

        <cancel-status-modal v-if="hasSmsTransaction" />

        <send-modal v-if="hasSmsTransaction" />

        <update-message-modal v-if="hasSmsTransaction" />

        <delete-modal v-if="hasSmsTransaction" />
    </div>
</template>

<script>
import { mapActions, mapGetters } from 'vuex';

import ProfileComponent from './content/profile';
import MessageComponent from './content/message';
import RecipientsComponent from './content/recipients';

import PendingStatusModal from './components/modals/pending-status';
import ApproveStatusModal from './components/modals/approve-status';
import CancelStatusModal from './components/modals/cancel-status';
import SendModal from './components/modals/send';
import UpdateMessageModal from './components/modals/update-message';
import DeleteModal from './components/modals/delete';

export default
{
    name: 'ViewComponent',

    components:
    {
        ProfileComponent,
        MessageComponent,
        RecipientsComponent,

        PendingStatusModal,
        ApproveStatusModal,
        CancelStatusModal,
        SendModal,
        UpdateMessageModal,
        DeleteModal
    },

    data()
    {
        return {
            activeTab: 'details',

            pendingStatusModal: false,
            approveStatusModal: false,
            cancelStatusModal: false,
            sendModal: false,
            updateMessageModal: false,
            deleteModal: false,
        };
    },

    created()
    {
        window.scrollTo(0,0);

        this.load();
    },

    computed:
    {
        ...mapGetters({
            smsTransaction: 'adminSmsTransaction/selected',
            isLoading: 'adminSmsTransaction/isLoading',
        }),

        hasSmsTransaction()
        {
            return Object.keys(this.smsTransaction).length > 0;
        },
    },
    
    methods:
    {
        ...mapActions({
            show: 'adminSmsTransaction/show',
        }),

        async load()
        {
            await this.show(`/administration/sms-transaction/${this.$route.params.code}`);
        },

        switchTab(tab)
        {
            this.activeTab = tab;
        },

        toggleModal(name, bool)
        {
            this[`${name}Modal`] = bool;
        },
    },
};
</script>
