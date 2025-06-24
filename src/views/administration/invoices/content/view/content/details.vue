<template>
    <div class="ap-animate ap-animate-fade-in ap-padding-small">
        <ap-grid>
            <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">

                <ap-grid :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                        <small>
                            BILLED TO:
                        </small>
                    </div>
                    
                    <div class="ap-width-1-1@s ap-width-2-3@m ap-width-2-3@l ap-text-right">
                        <p class="ap-text-bold ap-margin-remove"
                            v-if="!isLoading('show')">
                            BRGY {{invoice.barangay.barangay_name}}
                        </p>
                        <ap-placeholder
                            v-else
                            :width="'120px'" />
                    </div>

                </ap-grid>

                <ap-grid :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                        <small>
                            BILLING PERIOD:
                        </small>
                    </div>
                    
                    <div class="ap-width-1-1@s ap-width-2-3@m ap-width-2-3@l ap-text-right">
                        <p class="ap-text-bold ap-margin-remove"
                            v-if="!isLoading('show')">
                            {{ invoicePeriod }}
                        </p>
                        <ap-placeholder
                            v-else
                            :width="'120px'" />
                    </div>

                </ap-grid>

                <ap-grid :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                        <small>
                            DATE ISSUANCE:
                        </small>
                    </div>
                    
                    <div class="ap-width-1-1@s ap-width-2-3@m ap-width-2-3@l ap-text-right">
                        <p class="ap-text-bold ap-margin-remove"
                            v-if="!isLoading('show')">
                            {{invoiceDate}}
                        </p>
                        <ap-placeholder
                            v-else
                            :width="'120px'" />

                    </div>

                </ap-grid>

                <ap-grid :gutter="'small'"
                    class="ap-margin-remove-top">
                    <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                        <small :class="dueDateClass">
                            DUE DATE:
                        </small>
                    </div>
                    
                    <div class="ap-width-1-1@s ap-width-2-3@m ap-width-2-3@l ap-text-right">
                        <p class="ap-text-bold ap-margin-remove"
                            :class="dueDateClass"
                            v-if="!isLoading('show')">
                            {{dueDate}}
                        </p>
                        <ap-placeholder
                            v-else
                            :width="'120px'" />

                    </div>

                </ap-grid>

                <ap-grid :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                        <small>
                            ISSUED INVOICE NO.:
                        </small>
                    </div>
                    
                    <div class="ap-width-1-1@s ap-width-2-3@m ap-width-2-3@l ap-text-right">
                        <p class="ap-text-bold ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span v-if="invoice.issued_invoice_no">
                                {{invoice.issued_invoice_no}}
                            </span>
                            <span v-else
                                class="ap-text-italic">
                                N/a
                            </span>
                        </p>
                        <ap-placeholder
                            v-else
                            :width="'120px'" />
                    </div>

                </ap-grid>

                <ap-grid :gutter="'small'"
                    class="ap-margin-remove-top">
                    <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                        <small>
                            ISSUED OR NO.:
                        </small>
                    </div>
                    
                    <div class="ap-width-1-1@s ap-width-2-3@m ap-width-2-3@l ap-text-right">
                        <p class="ap-text-bold ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span v-if="invoice.issued_or_no">
                                {{invoice.issued_or_no}}
                            </span>
                            <span v-else
                                class="ap-text-italic">
                                N/a
                            </span>
                        </p>
                        <ap-placeholder
                            v-else
                            :width="'120px'" />
                    </div>

                </ap-grid>

                <ap-grid :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                        <small>
                            REMARKS:
                        </small>
                    </div>
                    
                    <div class="ap-width-1-1@s ap-width-2-3@m ap-width-2-3@l ap-text-right">
                        <p class="ap-text-bold ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span v-if="invoice.remarks">
                                {{invoice.remarks}}
                            </span>
                            <span v-else
                                class="ap-text-italic">
                                N/a
                            </span>
                        </p>
                        <ap-placeholder
                            v-else
                            :width="'120px'" />
                    </div>

                </ap-grid>

                <ap-grid :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                        <small>
                            LEFT REPRESENTATIVE:
                        </small>
                    </div>
                    
                    <div class="ap-width-1-1@s ap-width-2-3@m ap-width-2-3@l ap-text-right">
                        <div v-if="!isLoading('show')">
                            <div v-if="invoice.show_left_representative">
                                <p class="ap-text-bold ap-margin-remove">
                                    <span v-if="invoice.show_left_representative">
                                        {{invoice.left_representative_prefix}} {{invoice.left_representative_name}}
                                    </span>
                                </p>
                                <small>
                                    {{invoice.left_representative_position}}
                                </small>
                            </div>
                            <p class="ap-text-italic" v-else>
                                NOT INCLUDED
                            </p>
                        </div>
                        
                        <ap-placeholder
                            v-else
                            :width="'120px'" />
                    </div>

                </ap-grid>

                <ap-grid :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                        <small>
                            RIGHT REPRESENTATIVE:
                        </small>
                    </div>
                    
                    <div class="ap-width-1-1@s ap-width-2-3@m ap-width-2-3@l ap-text-right">
                        <div v-if="!isLoading('show')">

                            <div v-if="invoice.show_right_representative">
                                <p class="ap-text-bold ap-margin-remove">
                                    <span v-if="invoice.show_right_representative">
                                        {{invoice.right_representative_prefix}} {{invoice.right_representative_name}}
                                    </span>
                                </p>
                                <small>
                                    {{invoice.right_representative_position}}
                                </small>
                            </div>
                            <p class="ap-text-italic" v-else>
                                NOT INCLUDED
                            </p>
                        </div>
                        
                        <ap-placeholder
                            v-else
                            :width="'120px'" />
                    </div>

                </ap-grid>

            </div>
            <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                <h5 class="ap-text-bold ap-text-primary">
                    BILLING
                </h5>
                <ap-grid :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                        <small>
                            BILL AMOUNT:
                        </small>
                    </div>
                    
                    <div class="ap-width-1-1@s ap-width-2-3@m ap-width-2-3@l ap-text-right">
                        <h4 class="ap-text-bold"
                            v-if="!isLoading('show')">
                            {{billAmount}}
                        </h4>
                        <ap-placeholder
                            v-else
                            :width="'120px'" />
                    </div>

                </ap-grid>

                <ap-grid :gutter="'small'"
                    class="ap-margin-small-top">
                    <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                        <small>
                            SUB TOTAL:
                        </small>
                    </div>
                    
                    <div class="ap-width-1-1@s ap-width-2-3@m ap-width-2-3@l ap-text-right">
                        <p class="ap-text-bold ap-margin-remove"
                            v-if="!isLoading('show')">
                            {{subTotal}}
                        </p>
                        <ap-placeholder
                            v-else
                            :width="'120px'" />
                    </div>

                </ap-grid>

                <ap-grid :gutter="'small'"
                    class="ap-margin-remove-top">
                    <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                        <small>
                            DISCOUNT:
                        </small>
                    </div>
                    
                    <div class="ap-width-1-1@s ap-width-2-3@m ap-width-2-3@l ap-text-right">
                        <p class="ap-text-bold ap-margin-remove"
                            v-if="!isLoading('show')">
                            {{discount}}
                        </p>
                        <ap-placeholder
                            v-else
                            :width="'120px'" />
                    </div>

                </ap-grid>

                <!-- <ap-grid :gutter="'small'"
                    class="ap-margin-remove-top">
                    <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                        <small>
                            TAX:
                        </small>
                    </div>
                    
                    <div class="ap-width-1-1@s ap-width-2-3@m ap-width-2-3@l ap-text-right">
                        <p class="ap-text-bold ap-margin-remove"
                            v-if="!isLoading('show')">
                            {{tax}}
                        </p>
                        <ap-placeholder
                            v-else
                            :width="'120px'" />
                    </div>

                </ap-grid> -->

                <ap-grid :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                        <small>
                            TOTAL PAYMENT:
                        </small>
                    </div>
                    
                    <div class="ap-width-1-1@s ap-width-2-3@m ap-width-2-3@l ap-text-right">
                        <p class="ap-text-bold ap-margin-remove"
                            v-if="!isLoading('show')">
                            {{totalPayments}}
                        </p>
                        <ap-placeholder
                            v-else
                            :width="'120px'" />
                    </div>

                </ap-grid>
            </div>
        </ap-grid>

        <inclusions-component />

        <payments-component />

        <attachments-component />

    </div>
</template>

<script>
import { mapGetters } from 'vuex';

import { Dater, Text } from '@/utils';

import InclusionsComponent from './inclusions';
import PaymentsComponent from './payments';
import AttachmentsComponent from './attachments';

export default
{
    components:
    {
        InclusionsComponent,
        PaymentsComponent,
        AttachmentsComponent,
    },

    computed:
    {
        ...mapGetters({
            invoice: 'adminInvoice/selected',
            isLoading: 'adminInvoice/isLoading',
        }),

        billAmount()
        {
            let amount = parseFloat(this.invoice.total_inclusions);

            let less = parseFloat(this.invoice.discount) + parseFloat(this.invoice.tax);

            return Text.currency(amount - less);
        },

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

        totalPayments()
        {
            return Text.currency(this.invoice.total_payments);
        },

        invoiceDate()
        {
            return Dater.format(this.invoice.invoice_date);
        },

        dueDate()
        {
            return Dater.format(this.invoice.invoice_due_date);
        },

        invoicePeriod()
        {
            return `${Dater.format(this.invoice.start_date)} ~ ${Dater.format(this.invoice.end_date)}`;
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
        }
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
