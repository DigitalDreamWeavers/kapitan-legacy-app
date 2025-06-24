<template>
    <li>
        <div class="ap-card ap-card-body ap-padding-small ap-card-hover">
            <ap-grid :gutter="'small'">
                <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                    <h5 class="ap-margin-remove">
                        {{invoicePeriod}}
                    </h5>
                    <small>
                        {{ item.invoice_no }}
                    </small>

                    <div class="ap-margin-small-top">
                        <a class="ap-link-reset ap-point">
                            <div class="badge"
                                :class="statusClass">
                                {{item.status.name}}
                            </div>
                        </a>
                    </div>
                </div>
                <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                    <small class="ap-text-bold">
                        BILL AMOUNT
                    </small>

                    <h5 class="ap-margin-xsmall-top">
                        {{billAmount}}
                    </h5>

                    <small>
                        BALANCE: <span class="ap-text-bold">{{runningBalance}}</span>
                    </small>
                </div>
                <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                    <small class="ap-text-bold">
                        BILLING DATE
                    </small>

                    <h5 class="ap-margin-xsmall-top">
                        {{invoiceDate.toUpperCase()}}
                    </h5>

                    <small :class="dueDateClass"
                        v-if="item.status.id == 1">
                        DUE DATE: <span class="ap-text-bold">{{dueDate.toUpperCase()}}</span>
                    </small>
                </div>
            </ap-grid>

            <div class="ap-margin-top ap-padding-small"
                style="background: #f6f6f6;"
                v-if="showInclusions">

                <div v-if="!inclusionsLoading">
                    <p class="ap-text-italic ap-text-bold">
                        SERVICE INCLUSIONS:
                    </p>
                    <ul class="ap-list ap-list-divider ap-padding-remove"
                        v-if="inclusions.length">

                        <inclusion-component
                            v-for="(inclusion, index) in inclusions"
                            :key="index"
                            :item="inclusion" />
                    </ul>
                    <div v-else
                        class="ap-text-center">
                        <h5>
                            no inclusions yet
                        </h5>
                    </div>
                </div>
                <div v-else>
                    <div class="ap-margin-small-top"
                        v-for="index in 3"
                        :key="index">
                        <ap-placeholder
                            :size="'medium'" />
                        <ap-placeholder
                            :size="'small'" />
                    </div>
                </div>
                

            </div>

            <div class="ap-margin-top ap-padding-small"
                style="background: #f6f6f6;"
                v-if="showAttachments">

                <div v-if="!attachmentsLoading('index')">
                    <p class="ap-text-italic ap-text-bold">
                        ATTACHMENTS:
                    </p>
                    <ul class="ap-list ap-list-divider ap-padding-remove"
                        v-if="attachments.length">

                        <attachment-component
                            v-for="(attachment, index) in attachments"
                            :key="index"
                            :item="attachment" />
                    </ul>
                    <div v-else
                        class="ap-text-center">
                        <h5>
                            no attachments yet
                        </h5>
                    </div>
                </div>
                <div v-else>
                    <div class="ap-margin-small-top"
                        v-for="index in 3"
                        :key="index">
                        <ap-placeholder
                            :size="'medium'" />
                        <ap-placeholder
                            :size="'small'" />
                    </div>
                </div>
                

            </div>

            <div class="ap-margin-small-top">

                <ap-grid>
                    <div class="ap-width-expand@m">
                        <ap-button
                            :color="'primary'"
                            :size="'small'"
                            :rounded="true"
                            @click="openModal('download')">
                            DOWNLOAD BILLING
                        </ap-button>
                        <ap-button
                            v-if="item.status.id == 1"
                            :color="'primary'"
                            :size="'small'"
                            :outline="true"
                            :rounded="true"
                            @click="openModal('createAttachment')">
                            UPLOAD PAYMENT ATTACHMENT
                        </ap-button>
                    </div>
                    <div class="ap-text-right@m">
                        <ap-button
                            class="ap-margin-xsmall-right"
                            :color="'primary'"
                            :size="'small'"
                            :outline="true"
                            :rounded="true"
                            @click="toggleInclusions()">
                            {{showInclusions ? 'HIDE':'SHOW'}} INCLUSIONS
                        </ap-button>
                        <ap-button
                            :color="'primary'"
                            :size="'small'"
                            :outline="true"
                            :rounded="true"
                            @click="toggleAttachments()">
                            {{showAttachments ? 'HIDE':'SHOW'}} ATTACHMENTS
                        </ap-button>
                    </div>
                </ap-grid>

               
            </div>

        </div>
    </li>
</template>

<script>
import { mapActions, mapGetters } from 'vuex';

import { Dater, Text } from '@/utils';

import Http from '@/services';

import InclusionComponent from './inclusions/item';
import AttachmentComponent from './attachments/item';

export default
{
    components:
    {
        InclusionComponent,
        AttachmentComponent,
    },

    props:
    {
        item: Object,
    },

    data()
    {
        return {
            showInclusions: false,
            showAttachments: false,

            inclusions: [],
            inclusionsLoading: false,
        };
    },

    computed:
    {
        ...mapGetters({
            attachments: 'myBarangayBillingAttachment/items',
            attachmentsLoading: 'myBarangayBillingAttachment/isLoading',
        }),

        billAmount()
        {
            return Text.currency(this.item.bill_amount);
        },

        runningBalance()
        {
            return Text.currency(this.item.running_balance);
        },
        
        invoiceDate()
        {
            return Dater.format(this.item.invoice_date);
        },

        dueDateClass()
        {
            let dueDate = new Date(this.item.invoice_due_date);
            let today = new Date();

            if (dueDate.getTime() < today.getTime())
            {
                return 'ap-text-danger';
            }
            
            return '';
        },

        statusClass()
        {
            return {
                'bg-secondary': this.item.status.id == 1,
                'bg-success': this.item.status.id == 2,
                'bg-danger': this.item.status.id == 3
            };
        },

        deliveredClass()
        {
            return {
                'bg-secondary': !this.item.is_delivered,
                'bg-success': this.item.is_delivered,
            };
        },

        dueDate()
        {
            return Dater.format(this.item.invoice_due_date);
        },

        invoicePeriod()
        {
            return `${Dater.format(this.item.start_date)} ~ ${Dater.format(this.item.end_date)}`;
        },

        slugCode()
        {
            return this.item.slug
                ? this.item.slug.code
                : 'DELETED'
        },
    },

    methods:
    {
        ...mapActions({
            select: 'myBarangayBilling/select',
            loadAttachments: 'myBarangayBillingAttachment/load',
        }),

        toggleInclusions()
        {
            this.showInclusions = !this.showInclusions;
            this.showAttachments = false;

            if (this.showInclusions)
            {
                this.loadInclusions();
            }
        },

        toggleAttachments()
        {
            this.showAttachments = !this.showAttachments;
            this.showInclusions = false;

            if (this.showAttachments)
            {
                this.onLoadAttachments();
            }
        },

        async loadInclusions()
        {
            this.inclusionsLoading = true;

            const response = await Http.get(`/my-barangay/billing/${this.item.slug.code}/inclusions`);

            this.inclusionsLoading = false;

            if (response.status == 200)
            {
                this.inclusions = response.data.data;
            }
        },

        async onLoadAttachments()
        {
            await this.loadAttachments(`/my-barangay/billing/${this.item.slug.code}/attachments`);
        },

        openModal(name)
        {
            this.select(this.item);

            this.$parent.toggleModal(name, true);
        },
    },
};
</script>
