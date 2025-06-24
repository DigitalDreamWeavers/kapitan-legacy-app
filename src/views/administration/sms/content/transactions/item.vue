<template>
    <li>
        <ap-grid :gutter="'small'">
            <div class="ap-width-expand">
                <h5 class="ap-text-bold ap-margin-remove">
                    {{item.mobile_number}}
                </h5>
            </div>
            <div class="ap-text-right">
                <small class="ap-text-italic"
                    v-if="item.status.id == 2">
                    Sent {{item.sent_at}}
                </small>
                <div v-else
                    class="badge"
                    :class="statusClass">
                    {{item.status.name}}
                </div>
            </div>
        </ap-grid>

        <div class="ap-margin-small-top">
            <div
                v-html="item.message">
            </div>
        </div>

        <div class="ap-margin-small-top"
            v-if="item.status.id == 3">
            <small>
                REMARKS: <span class="ap-text-italic ap-text-danger">{{item.failure_message}}</span>
            </small>
        </div>
        
        <div class="ap-text-right"
            v-if="smsCredit.status.id == 1 && item.status.id == 3">
            <ap-button
                :size="'small'"
                :color="'warning'"
                :outline="true"
                :rounded="true"
                @click="openModal('updateTransaction')">
                UPDATE
            </ap-button>
        </div>
    </li>
</template>

<script>
import { mapActions } from 'vuex';

import { Text, Dater } from '@/utils';

export default
{
    props:
    {
        item: Object,
    },

    computed:
    {
        statusClass()
        {
            return {
                'bg-secondary': this.item.status.id == 1,
                'bg-success': this.item.status.id == 2,
                'bg-danger': this.item.status.id == 3,
            };
        },

        smsCredit()
        {
            return this.$parent.$props.item;
        },
    },

    methods:
    {
        ...mapActions({
            selectSmsTransaction: 'adminSmsCredit/selectSmsTransaction',
            selectSmsCredit: 'adminSmsCredit/select',
        }),

        openModal(name)
        {
            this.selectSmsCredit(this.smsCredit);

            this.selectSmsTransaction(this.item);

            this.$parent.$parent.toggleModal(name, true);
        },
    }
};
</script>