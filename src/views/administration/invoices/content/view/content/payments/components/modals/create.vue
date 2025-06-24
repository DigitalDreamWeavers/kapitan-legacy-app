<template>
    <ap-modal
        :isOpen.sync="$parent.$data.createModal"
        :isCenter="true">

        <ap-modal-body>
            <ap-modal-title>
                Create Payment
            </ap-modal-title>

            <hr class="ap-margin-small-top">

            <form class="ap-form-stacked"
                @submit.prevent="submit()">

                <fieldset class="ap-fieldset">
                    <div class="ap-text-center">
                        <p class="ap-text-bold ap-text-underline ap-margin-remove-bottom">
                            INVOICE NO.
                        </p>

                        <h4 class="ap-margin-remove-top">
                            {{invoice.invoice_no}}
                        </h4>
                    </div>

                    <div class="ap-margin-top">
                        <ap-input
                            type="number"
                            step=".01"
                            :required="true"
                            :readonly="isLoading('store')"
                            :label="'* Amount'"
                            :placeholder="'ex. 0'"
                            v-model="form.amount"
                            :error="hasError('amount') ? errors.amount[0] : ''"/>

                        <ap-grid :gutter="'small'">
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <div class="ap-margin">
                                    <label class="ap-form-label ap-text-bold"
                                        :class="{ 'ap-text-danger': hasError('payment_mode')}">
                                        * Mode of Payment
                                    </label>
                                    <select class="ap-select"
                                        v-model="form.payment_mode"
                                        required="true">
                                        <option :value="''" disabled>-- select mode --</option>
                                        <option :value="1">CASH</option>
                                        <option :value="2">DEBIT/CREDIT CARD</option>
                                        <option :value="3">CHEQUE</option>
                                        <option :value="4">BANK TRANSFER</option>
                                    </select>

                                    <small class="ap-text-bold vh-text-danger"
                                        v-if="hasError('payment_mode')">
                                        {{errors.payment_mode[0]}}
                                    </small>
                                </div>
                            </div>
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <ap-input
                                    type="date"
                                    :required="true"
                                    :readonly="isLoading('store')"
                                    :label="'* Date of Payment'"
                                    v-model="form.payment_date"
                                    :error="hasError('payment_date') ? errors.payment_date[0] : ''"/>
                            </div>
                        </ap-grid>

                        <ap-grid :gutter="'small'">
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <ap-input
                                    type="text"
                                    :readonly="isLoading('store')"
                                    :label="'Bank Reference No.'"
                                    :placeholder="'ex. 20221010'"
                                    v-model="form.bank_reference_no"
                                    :error="hasError('bank_reference_no') ? errors.bank_reference_no[0] : ''"/>
                            </div>
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <ap-input
                                    list="bankNames"
                                    type="text"
                                    :readonly="isLoading('store')"
                                    :label="'Bank Name'"
                                    :placeholder="'ex. LANDBANK'"
                                    v-model="form.bank_name"
                                    :error="hasError('bank_name') ? errors.bank_name[0] : ''"/>

                                <datalist id="bankNames">
                                    <option value="METROBANK" />
                                    <option value="RCBC" />
                                    <option value="AUB" />
                                    <option value="BPI" />
                                    <option value="BDO" />
                                    <option value="PNB" />
                                    <option value="UNIONBANK" />
                                    <option value="SECURITY BANK" />
                                    <option value="EASTWEST BANK" />
                                    <option value="CHINABANK" />
                                    <option value="LANDBANK" />
                                    <option value="CITY BANK" />
                                </datalist>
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
                </fieldset>

                <div class="ap-margin ap-text-right">
                    <ap-button
                        v-if="!isLoading('store')"
                        type="button"
                        class="ap-margin-small-right"
                        :rounded="true"
                        @click="closeModal()">
                        Cancel
                    </ap-button>
                    <ap-button
                        type="submit"
                        :color="'primary'"
                        :rounded="true"
                        :loading="isLoading('store')">
                        Submit
                    </ap-button>
                </div>
            </form>
        </ap-modal-body>
    </ap-modal>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import { Form, Toast, Dater } from '@/utils';

export default
{
    data()
    {
        return {
            errors: {},

            form:
            {
                amount: 0,
                payment_mode: '',
                payment_date: '',
                bank_reference_no: '',
                bank_name: '',
                remarks: '',
            },
        };
    },

    created()
    {
        this.initialize();
    },

    computed:
    {
        ...mapGetters({
            invoice: 'adminInvoice/selected',
            isLoading: 'adminInvoicePayment/isLoading',
        }),
    },

    methods:
    {
        ...mapActions({
            store: 'adminInvoicePayment/store',
        }),

        async submit()
        {
            this.errors = {};
            
            const response = await this.store({
                url: `/administration/invoice/${this.$route.params.code}/payment`,
                form: this.form,
            });

            if (response.status === 201)
            {
                this.calculateInvoice(response.data);

                this.initialize();

                this.closeModal();

                Toast.success({
                    message: 'Payment has been created.'
                });
            }
            else if (response.status === 422)
            {
                this.errors = response.data.errors;

                Toast.error({
                    message: 'Kindly double check your form.',
                });
            }
            else if (response.status === 403)
            {
                let message = 'Sorry, you cannot perform this action.';

                Toast.error({
                    message: response.data.error.description
                        ? response.data.error.description
                        : message,
                });
            }
            else if (response.status === 404)
            {
                let message = 'Data not found. Please try again.';

                Toast.error({
                    message: response.data.error.description
                        ? response.data.error.description
                        : message,
                });
            }
            else
            {
                let message = 'Something went wrong. Please try again.';

                Toast.error({
                    message: response.data.error.description
                        ? response.data.error.description
                        : message,
                });
            }
        },

        initialize()
        {
            this.form.amount = 0;
            this.form.payment_mode = '';
            this.form.payment_date = Dater.rawToday();
            this.form.bank_reference_no = '';
            this.form.bank_name = '';
            this.form.remarks = '';
        },

        calculateInvoice(data)
        {
            this.invoice.total_payments = parseFloat(this.invoice.total_payments) + parseFloat(data.amount);
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },

        closeModal()
        {
            this.$parent.toggleModal('create', false);
        },
    },
};
</script>
