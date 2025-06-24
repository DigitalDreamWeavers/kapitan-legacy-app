<template>
    <div class="card card-body ap-padding">

        <div class="ap-text-center">
            <div class="ap-avatar ap-avatar-xlarge">
                <div class="ap-avatar-content">
                    <div>
                        <span class="ap-avatar-label">
                            <i class="bx bx-layer"></i>
                        </span>
                    </div>
                </div>
            </div>

            <h4 class="ap-margin-small-top"
                v-if="!isLoading('show')">
                {{invoicePeriod}}
            </h4>
            <ap-placeholder
                :size="'medium'"
                v-else />

            <p v-if="!isLoading('show')">
                {{ invoice.invoice_no }}
            </p>

            <div class="ap-margin-small-top"
                v-if="!isLoading('show')">
                <span class="badge bg-primary ap-margin-xsmall-right"
                    style="font-size: 12px;">
                    {{invoice.barangay.barangay.name}}
                </span>
            </div>

            <div class="ap-margin-xsmall-top"
                v-if="!isLoading('show')">
                <span class="badge bg-secondary">
                    {{invoice.barangay.city.name}}, {{invoice.barangay.province.name}}
                </span>
            </div>

            <div class="ap-margin-top">
                <small>
                    BILL AMOUNT
                </small>

                <div>
                    <h4 class="ap-text-bold"
                        v-if="!isLoading('show')">
                        {{billAmount}}
                    </h4>
                    <ap-placeholder
                        v-else
                        :width="'120px'" />
                </div>
                
            </div>

            <div class="ap-margin-top">
                <small>
                    RUNNING BALANCE
                </small>

                <div>
                    <h4 class="ap-text-bold"
                        v-if="!isLoading('show')">
                        {{runningBalance}}
                    </h4>
                    <ap-placeholder
                        v-else
                        :width="'120px'" />
                </div>
                
            </div>

            <div class="ap-margin-top">
                <small>
                    STATUS
                </small>

                <div>
                    <div class="ap-margin-xsmall-top"
                        v-if="!isLoading('show')">
                        <div class="badge"
                            :class="statusClass">
                            {{invoice.status.name}}
                        </div>
                    </div>
                    <ap-placeholder
                        v-else
                        :width="'120px'" />

                    <div class="ap-margin-xsmall-top"
                        v-if="!isLoading('show')">
                        <div class="badge"
                            :class="deliveredClass">
                            {{invoice.is_delivered ? 'BILLING SENT':'NOT YET SENT'}}
                        </div>
                    </div>
                    <ap-placeholder
                        v-else
                        :width="'120px'" />
                </div>
            </div>
        </div>

        <div class="ap-margin-top ap-text-right"
            v-if="!isLoading('show')">
            <div class="ap-margin-top">
                <small class="ap-text-italic"
                    :data-tooltip="invoice.created_at">
                    Created <ap-moment :datetime="invoice.created_at" />
                </small>
            </div>
            <div class="ap-margin-xsmall-top">
                <small class="ap-text-italic"
                    :data-tooltip="invoice.updated_at">
                    Updated <ap-moment :datetime="invoice.updated_at" />
                </small>
            </div>
        </div>

        <hr>

        <div class="ap-margin-top ap-text-center"
            v-if="!isLoading('show')">

            <div>
                <ap-button
                    data-tooltip="Send Invoice"
                    :color="'secondary'"
                    :size="'small'"
                    :outline="true"
                    :rounded="true"
                    @click="openModal('updateDelivered')">
                    {{invoice.is_delivered ? 'UNSEND':'SEND'}} BILLING
                </ap-button>

                <span class="ap-margin-xsmall-left ap-margin-xsmall-right">
                    |
                </span>

                <ap-button
                    v-if="[2,3].includes(invoice.status.id)"
                    data-tooltip="Unpaid Status"
                    :color="'secondary'"
                    :size="'small'"
                    :outline="true"
                    :rounded="true"
                    @click="openModal('updateStatusUnpaid')">
                    UNPAID BILLING
                </ap-button>
                <ap-button
                    v-if="[1].includes(invoice.status.id)"
                    data-tooltip="Paid Status"
                    :color="'success'"
                    :size="'small'"
                    :rounded="true"
                    @click="openModal('updateStatusPaid')">
                    PAID BILLING
                </ap-button>
                <ap-button
                    v-if="[1,2].includes(invoice.status.id)"
                    data-tooltip="Paid Status"
                    :color="'danger'"
                    :size="'small'"
                    :rounded="true"
                    @click="openModal('updateStatusCanceled')">
                    CANCEL BILLING
                </ap-button>
            </div>

            <div class="ap-margin-top">
                <router-link
                    data-tooltip="Update"
                    class="ap-button ap-button-outline-warning ap-button-small ap-button-full-rounded ap-margin-xsmall-right"
                    :to="`/administration/invoices/${slugCode}/edit`">
                    <i class="lni lni-pencil ap-margin-xsmall-right"></i> EDIT
                </router-link>
                <ap-button
                    data-tooltip="Update Discount"
                    class=""
                    :color="'warning'"
                    :size="'small'"
                    :outline="true"
                    :rounded="true"
                    @click="openModal('updateDiscountTax')">
                    <i class="lni lni-pencil ap-margin-xsmall-right"></i> DISCOUNT
                </ap-button>
            </div>

            <div class="ap-margin-top">
                <ap-button
                    data-tooltip="Download Invoice"
                    :color="'primary'"
                    :size="'small'"
                    :outline="true"
                    :rounded="true"
                    @click="openModal('download')">
                    DOWNLOAD
                </ap-button>
            </div>
        </div>

    </div>
</template>

<script>
import { mapGetters } from 'vuex';

import { Text, Dater } from '@/utils';

export default
{
    computed:
    {
        ...mapGetters({
            invoice: 'adminInvoice/selected',
            isLoading: 'adminInvoice/isLoading',
        }),

        subTotal()
        {
            return Text.currency(this.invoice.total_inclusions);
        },

        discount()
        {
            return Text.currency(this.invoice.discount);
        },

        tax()
        {
            return Text.currency(this.invoice.tax);
        },

        billAmount()
        {
            let amount = parseFloat(this.invoice.total_inclusions);

            let less = parseFloat(this.invoice.discount) + parseFloat(this.invoice.tax);

            return Text.currency(amount - less);
        },

        runningBalance()
        {
            let amount = parseFloat(this.invoice.total_inclusions);

            let less = parseFloat(this.invoice.discount) + parseFloat(this.invoice.tax) + parseFloat(this.invoice.total_payments);

            return Text.currency(amount - less);
        },

        invoiceDate()
        {
            return Dater.format(this.invoice.invoice_date);
        },

        invoicePeriod()
        {
            return `${Dater.format(this.invoice.start_date)} ~ ${Dater.format(this.invoice.end_date)}`;
        },

        dueDate()
        {
            return Dater.format(this.invoice.invoice_due_date);
        },

        dueDateClass()
        {
            let dueDate = new Date(this.invoice.invoice_due_date);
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
                'bg-secondary': this.invoice.status.id == 1,
                'bg-success': this.invoice.status.id == 2,
                'bg-danger': this.invoice.status.id == 3
            };
        },

        deliveredClass()
        {
            return {
                'bg-secondary': !this.invoice.is_delivered,
                'bg-success': this.invoice.is_delivered,
            };
        },

        slugCode()
        {
            return this.invoice.slug
                ? this.invoice.slug.code
                : 'DELETED'
        },
    },

    methods:
    {
        openModal(name)
        {
            this.$parent.toggleModal(name, true);
        },
    },
}
</script>
