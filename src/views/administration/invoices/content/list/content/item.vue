<template>
    <li>
        <div class="ap-card ap-card-body ap-padding-small ap-card-hover">
            <ap-grid :gutter="'small'">
                <div class="ap-width-expand@m">
                    <ap-grid :gutter="'small'">
                        <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                            <router-link
                                class="ap-link-reset ap-point"
                                :to="`/administration/invoices/${slugCode}`">
                                <h5 class="ap-margin-remove">
                                    {{invoicePeriod}}
                                </h5>
                            </router-link>

                            <div class="ap-margin-xsmall-top">
                                <small>
                                    {{ item.invoice_no }}
                                </small>
                            </div>

                            <div class="ap-margin-small-top">
                                <a class="ap-link-reset ap-point">
                                    <div class="badge"
                                        :class="statusClass">
                                        {{item.status.name}}
                                    </div>
                                </a>
                            </div>

                            <div class="ap-margin-xsmall-top">
                                <a class="ap-link-reset ap-point"
                                    @click="openModal('updateDelivered')">
                                    <div class="badge"
                                        :class="deliveredClass">
                                        {{item.is_delivered ? 'BILLING SENT':'NOT YET SENT'}}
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
                                INVOICE DATE
                            </small>

                            <h5 class="ap-margin-xsmall-top">
                                {{invoiceDate.toUpperCase()}}
                            </h5>

                            <small :class="dueDateClass">
                                DUE DATE: <span class="ap-text-bold">{{dueDate.toUpperCase()}}</span>
                            </small>
                        </div>
                    </ap-grid>

                </div>
                <div class="ap-text-right@m">
                    <div>
                        <span class="badge bg-secondary">
                            {{item.barangay.city.name}}, {{item.barangay.province.name}}
                        </span>
                    </div>
                    <div class="ap-margin-small-top">
                        <div class="badge bg-primary"
                            style="font-size: 14px;">
                            {{item.barangay.barangay.name}}
                        </div>
                    </div>

                    <div class="ap-margin-top">
                        <small class="ap-text-italic"
                            :data-tooltip="item.created_at">
                            Created <ap-moment :datetime="item.created_at" />
                        </small>
                    </div>
                    <div class="ap-margin-xsmall-top">
                        <small class="ap-text-italic"
                            :data-tooltip="item.updated_at">
                            Updated <ap-moment :datetime="item.updated_at" />
                        </small>
                    </div>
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

            <ap-grid
                :gutter="'small'"
                class="ap-margin-small-top">
                <div class="ap-width-expand@m">
                    <ap-button
                        :color="'primary'"
                        :size="'small'"
                        :outline="true"
                        :rounded="true"
                        @click="toggleInclusions()">
                        {{showInclusions ? 'HIDE':'SHOW'}} INCLUSIONS
                    </ap-button>
                </div>
                <div class="ap-text-right@m">
                    <ap-button
                        :color="'secondary'"
                        :size="'small'"
                        :outline="true"
                        :rounded="true"
                        @click="openModal('updateDelivered')">
                        {{item.is_delivered ? 'UN-SEND':'SEND'}} BILLING
                    </ap-button>

                    <span class="ap-margin-small-left ap-margin-small-right">
                        |
                    </span>

                    <ap-button
                        :color="'primary'"
                        :size="'small'"
                        :outline="true"
                        :rounded="true"
                        @click="openModal('download')">
                        DOWNLOAD
                    </ap-button>

                    <span class="ap-margin-small-left ap-margin-small-right">
                        |
                    </span>

                    <router-link
                        class="ap-button ap-button-outline-warning ap-button-small ap-button-full-rounded ap-margin-xsmall-right"
                        :to="`/administration/invoices/${slugCode}/edit`">
                        EDIT
                    </router-link>
                    
                    <!-- <ap-button
                        :color="'danger'"
                        :size="'small'"
                        :outline="true"
                        :rounded="true"
                        @click="openModal('delete')">
                        DELETE
                    </ap-button> -->
                </div>
            </ap-grid>

        </div>
    </li>
</template>

<script>
import { mapActions } from 'vuex';

import { Dater, Text } from '@/utils';

import Http from '@/services';

import InclusionComponent from './inclusions/item';

export default
{
    components:
    {
        InclusionComponent,
    },

    props:
    {
        item: Object,
    },

    data()
    {
        return {
            showInclusions: false,
            
            inclusions: [],
            inclusionsLoading: false,
        };
    },

    computed:
    {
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

        invoicePeriod()
        {
            return `${Dater.format(this.item.start_date)} ~ ${Dater.format(this.item.end_date)}`;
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
            select: 'adminInvoice/select',
        }),

        toggleInclusions()
        {
            this.showInclusions = !this.showInclusions;

            if (this.showInclusions)
            {
                this.loadInclusions();
            }
        },

        async loadInclusions()
        {
            this.inclusionsLoading = true;

            const response = await Http.get(`/administration/invoice/${this.item.slug.code}/inclusions`);

            this.inclusionsLoading = false;

            if (response.status == 200)
            {
                this.inclusions = response.data.data;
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
