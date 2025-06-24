<template>
    <li>
        <div class="ap-card ap-card-body ap-padding-small ap-card-hover">
            
            <ap-grid :gutter="'small'">
                <div class="ap-width-expand">
                    <ap-grid :gutter="'small'">
                        <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                            <h5 class="ap-margin-remove">
                                {{item.code}}
                            </h5>

                            <p class="ap-margin-small-top">
                                {{creditDate.toUpperCase()}}
                            </p>

                        </div>
                        <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                            <small class="ap-text-bold">
                                CREDIT AMOUNT
                            </small>

                            <h5 class="ap-margin-xsmall-top">
                                {{creditAmount}}
                            </h5>

                            <small>
                                SMS: <span class="ap-text-bold">{{item.success_transactions_count}} / {{item.transactions_count}}</span> sent
                            </small>
                        </div>
                        <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                            <small class="ap-text-bold">
                                CREDIT CHARGE / SENT
                            </small>

                            <h5 class="ap-margin-xsmall-top">
                                {{creditPerSent}}
                            </h5>
                            <small>
                                NO. OF CREDIT: <span class="ap-text-bold">{{item.no_of_credit}}</span> ({{item.message_length}} / {{item.max_char_length}} char)
                            </small>
                        </div>
                    </ap-grid>
                </div>
                <div class="ap-text-right">
                    <div>
                        <div class="badge bg-primary">
                            {{item.credit_type.name}}
                        </div>
                    </div>

                    <div class="ap-margin-small-top">
                        <div class="badge"
                            :class="statusClass">
                            {{item.status.name}}
                        </div>
                    </div>
                    
                </div>
            </ap-grid>

            <div class="ap-margin-top ap-padding-small"
                style="background: #f6f6f6;"
                v-if="showRecipients">

                <small class="ap-text-bold">
                    MESSAGE RECIPIENTS:
                </small>

                <div class="ap-margin-top ap-card-scroll-custom"
                    v-if="!transactionsLoading">
                    <ul class="ap-list ap-list-divider"
                        style="padding-left: 0px;"
                        v-if="transactions.length">

                        <transactions-component
                            v-for="(transaction, index) in transactions"
                            :key="index"
                            :item="transaction" />
                    </ul>
                    
                    <p class="ap-text-italic" v-else>
                        no message recipient yet
                    </p>
                </div>
                
                <div class="ap-margin-top"
                    v-else>
                    <ap-placeholder
                        :size="'medium'"
                            />
                    <ap-placeholder
                        class="ap-margin-xsmall-top"
                        :size="'medium'"
                            />
                    <ap-placeholder
                        class="ap-margin-xsmall-top"
                        :size="'medium'"
                            />
                    <ap-placeholder
                        class="ap-margin-xsmall-top"
                        :size="'medium'"
                            />
                    <ap-placeholder
                        class="ap-margin-xsmall-top"
                        :size="'medium'"
                            />
                </div>
            </div>

            <ap-grid :gutter="'small'"
                class="ap-margin-top">
                <div class="ap-width-expand">
                    <ap-button
                        class="ap-margin-xsmall-right"
                        :color="'primary'"
                        :size="'small'"
                        :outline="true"
                        :rounded="true"
                        @click="toggleRecipient()">
                        {{showRecipients ? 'HIDE':'SHOW'}} RECIPIENTS
                    </ap-button>
                </div>
                <div class="ap-text-right">
                    <div>
                        <small class="ap-text-italic">
                            Initiated by {{createdBy}}
                        </small>
                    </div>
                    <div>
                        <small class="ap-text-italic">
                            <ap-moment :datetime="item.created_at" />
                        </small>
                    </div>
                </div>
            </ap-grid>

        </div>
    </li>
</template>

<script>
import { mapActions, mapGetters } from 'vuex';

import { Dater, Text } from '@/utils';

import Http from '@/services';

import TransactionsComponent from './transactions/item';

export default
{
    props:
    {
        item: Object,
    },

    components:
    {
        TransactionsComponent,
    },

    data()
    {
        return {
            showRecipients: false,

            transactions: [],
            transactionsLoading: false,
        };
    },

    computed:
    {
        statusClass()
        {
            return {
                'bg-secondary': this.item.status.id == 1,
                'bg-success': this.item.status.id == 2,
                'bg-warning': this.item.status.id == 3,
            }
        },

        creditAmount()
        {
            return Text.currency(this.item.amount);
        },

        creditDate()
        {
            return Dater.format(this.item.credit_date);
        },

        creditPerSent()
        {
            return Text.currency(this.item.credit_per_sent);
        },

        createdBy()
        {
            return `${this.item.created_by.full_name}`
        },

    },

    methods:
    {
        ...mapActions({
            select: 'myBarangaySms/select',
        }),

        toggleRecipient()
        {
            this.showRecipients = !this.showRecipients;

            if (this.showRecipients)
            {
                this.loadTransactions();
            }
        },

        async loadTransactions()
        {
            this.transactionsLoading = true;

            const response = await Http.get(`/my-barangay/sms-credit/${this.item.id}/transactions`);

            this.transactionsLoading = false;

            if (response.status == 200)
            {
                this.transactions = response.data.data;
            }
        },

        openModal(name)
        {
            this.select(this.item);

            this.$parent.toggleModal(name, true);
        },
    },
};
</script>

<style scoped>
    .ap-card-scroll-custom {
        height: 200px;
        overflow: hidden;
    }
    .ap-card-scroll-custom:hover {
        overflow-y: scroll;
    }
</style>