<template>
    <div class="ap-margin-top">
        <div class="ap-text-center">
            <p class="ap-text-bold ap-text-underline ap-text-center">
                BILLING NO.
            </p>
            <h4 class="ap-text-bold"
                v-if="hasBarangay">
                {{invoiceNo}}
            </h4>
            <p class="ap-text-italic"
                v-else>
                No selected barangay yet
            </p>
        </div>

        <div class="ap-margin-medium-top">
            <ap-grid :gutter="'small'">
                <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                    <ap-input
                        type="date"
                        :required="true"
                        :readonly="isLoading('store')"
                        :label="'* Date of Billing'"
                        v-model="form.invoice_date"
                        :error="hasError('invoice_date') ? errors.invoice_date[0] : ''"/>
                </div>
                <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                    <ap-input
                        type="date"
                        :required="true"
                        :readonly="isLoading('store')"
                        :label="'* Due Date'"
                        v-model="form.invoice_due_date"
                        :error="hasError('invoice_due_date') ? errors.invoice_due_date[0] : ''"/>
                </div>
            </ap-grid>

            <p class="ap-text-bold ap-text-italic ap-margin-top">
                BILLING PERIOD
            </p>

            <ap-grid :gutter="'small'">
                <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                    <ap-input
                        type="date"
                        :required="true"
                        :readonly="isLoading('store')"
                        :label="'* Start Date'"
                        v-model="form.start_date"
                        :error="hasError('start_date') ? errors.start_date[0] : ''"/>
                </div>
                <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                    <ap-input
                        type="date"
                        :required="true"
                        :readonly="isLoading('store')"
                        :label="'* End Date'"
                        v-model="form.end_date"
                        :error="hasError('end_date') ? errors.end_date[0] : ''"/>
                </div>
            </ap-grid>
            
            <ap-grid :gutter="'small'">
                <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                    <ap-input
                        type="text"
                        :readonly="isLoading('store')"
                        :label="'Issued Invoice No.'"
                        :placeholder="'ex. 2001001'"
                        v-model="form.issued_invoice_no"
                        :error="hasError('issued_invoice_no') ? errors.issued_invoice_no[0] : ''"/>
                </div>
                <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                    <ap-input
                        type="text"
                        :readonly="isLoading('store')"
                        :label="'Issued OR No.'"
                        :placeholder="'ex. 2001001'"
                        v-model="form.issued_or_no"
                        :error="hasError('issued_or_no') ? errors.issued_or_no[0] : ''"/>
                </div>
            </ap-grid>

            <div class="ap-margin-small-top">
                <label class="ap-form-label ap-text-bold"
                    :class="{ 'ap-text-danger': hasError('remarks') }">
                    Other Remarks
                </label>

                <textarea
                    cols="30"
                    rows="5"
                    class="ap-textarea ap-textarea-message"
                    placeholder="enter your remarks here..."
                    v-model="form.remarks">
                </textarea>

                <small class="ap-text-bold ap-text-danger"
                    v-if="hasError('remarks')">
                    {{errors.remarks[0]}}
                </small>
            </div>
        </div>
    </div>
</template>

<script>
import { mapGetters } from 'vuex';

import { Form, Dater } from '@/utils';

export default
{
    computed:
    {
        ...mapGetters({
            isLoading: 'adminInvoice/isLoading',
        }),

        errors:
        {
            get()
            {
                return this.$parent.$data.errors;
            },

            set(value)
            {
                this.$parent.$data.errors = value;
            },
        },

        form()
        {
            return this.$parent.$data.form;
        },

        barangay()
        {
            return this.$parent.$data.barangay;
        },

        hasBarangay()
        {
            return Object.keys(this.barangay).length > 0;
        },

        invoiceNo()
        {
            let invoiceNo = 'BILL-';
                invoiceNo += Dater.format(this.form.invoice_date, 'mmyyyy');
                invoiceNo += this.hasBarangay ? (this.barangay.invoice_no + '-') : '000-';
                invoiceNo += '###';
            
            return invoiceNo;
        },

        invoiceDate()
        {
            return this.form.invoice_date;
        },
    },

    methods:
    {
        onUpdate()
        {
            this.form.invoice_due_date = Dater.addDays(30, this.form.invoice_date);
        },

        hasError(name = null)
        {
            return this.$parent.hasError(name);
        },
    },

    watch:
    {
        invoiceDate()
        {
            this.onUpdate();
        },
    },
};
</script>