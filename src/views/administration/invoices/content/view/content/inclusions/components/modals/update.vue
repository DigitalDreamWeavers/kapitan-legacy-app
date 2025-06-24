<template>
    <ap-modal
        :isOpen.sync="$parent.$data.updateModal"
        :isCenter="true">

        <ap-modal-body>
            <ap-modal-title>
                Update Service Inclusion
            </ap-modal-title>

            <hr class="ap-margin-small-top">

            <form class="ap-form-stacked"
                @submit.prevent="submit()">

                <fieldset class="ap-fieldset">
                    <div class="ap-text-center">
                        <p class="ap-text-bold ap-text-underline">
                            BILLING NO.
                        </p>

                        <h4>
                            {{invoice.invoice_no}}
                        </h4>
                    </div>

                    <div class="ap-margin-top">
                        <ap-grid :gutter="'small'">
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <ap-input
                                    type="date"
                                    required="true"
                                    :readonly="isLoading('update')"
                                    :label="'* Start Date'"
                                    v-model="form.start_date"
                                    :error="hasError(`start_date`) ? errors[`start_date`][0] : ''"/>
                            </div>
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <ap-input
                                    type="date"
                                    required="true"
                                    :readonly="isLoading('update')"
                                    :label="'* End Date'"
                                    v-model="form.end_date"
                                    :error="hasError(`end_date`) ? errors[`end_date`][0] : ''"/>
                            </div>
                        </ap-grid>

                        <ap-grid :gutter="'small'">
                            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                                <div class="ap-margin">
                                    <label class="ap-form-label ap-text-bold"
                                        :class="{ 'ap-text-danger': hasError(`inclusion_type`)}">
                                        * Type of Inclusion
                                    </label>
                                    <select class="ap-select"
                                        v-model="form.inclusion_type"
                                        required="true"
                                        @change="onChangeInclusionType">
                                        <option :value="''" disabled>-- select type --</option>
                                        <option :value="1">OTHER CHARGES</option>
                                        <option :value="2">DOMAIN & HOSTING</option>
                                        <option :value="3">VIRTUAL STORAGE</option>
                                        <option :value="4">BRANDING SMS</option>
                                        <option :value="5">REGULAR SMS</option>
                                    </select>

                                    <small class="ap-text-bold vh-text-danger"
                                        v-if="hasError(`inclusion_type`)">
                                        {{errors[`inclusion_type`][0]}}
                                    </small>
                                </div>
                            </div>
                            <div class="ap-width-1-1@s ap-width-2-3@m ap-width-2-3@l">
                                <ap-input
                                    list="nameOfServices"
                                    type="text"
                                    :readonly="isLoading('update')"
                                    :label="'* Name of Service'"
                                    :placeholder="'ex. DOMAIN & HOSTING'"
                                    v-model="form.name"
                                    :error="hasError(`name`) ? errors[`name`][0] : ''"/>

                                <datalist id="nameOfServices">
                                    <option value="DOMAIN & HOSTING" />
                                    <option value="VIRTUAL STORAGE (GB)" />
                                    <option value="BRANDING SMS" />
                                    <option value="REGULAR SMS" />
                                </datalist>
                            </div>
                        </ap-grid>

                        <ap-grid :gutter="'small'">
                            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                                <ap-input
                                    type="number"
                                    :required="true"
                                    :readonly="isLoading('update')"
                                    :label="'* Qty'"
                                    :placeholder="'ex. 0'"
                                    v-model="form.quantity"
                                    :error="hasError('quantity') ? errors.quantity[0] : ''"/>
                            </div>
                            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                                <ap-input
                                    type="number"
                                    step=".01"
                                    :required="true"
                                    :readonly="isLoading('update')"
                                    :label="'* Unit Price'"
                                    :placeholder="'ex. 0'"
                                    v-model="form.unit_price"
                                    :error="hasError('unit_price') ? errors.unit_price[0] : ''"/>
                            </div>
                            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                                <ap-input
                                    type="number"
                                    step=".01"
                                    :readonly="isLoading('update')"
                                    :label="'Discount'"
                                    :placeholder="'ex. 0'"
                                    v-model="form.discount"
                                    :error="hasError('discount') ? errors.discount[0] : ''"/>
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
                        v-if="!isLoading('update')"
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
                        :loading="isLoading('update')">
                        Submit
                    </ap-button>
                </div>
            </form>
        </ap-modal-body>
    </ap-modal>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import { Form, Toast } from '@/utils';

export default
{
    data()
    {
        return {
            errors: {},

            form:
            {
                inclusion_type: '',
                start_date: '',
                end_date: '',
                name: '',
                description: '',
                quantity: 1,
                unit_price: 0,
                amount: 0,
                discount: 0,
                tax: 0,
                remarks: '',
            },

            current_amount: 0,
            current_discount: 0,
            current_tax: 0,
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
            inclusion: 'adminInvoiceInclusion/selected',
            isLoading: 'adminInvoiceInclusion/isLoading',
        }),
    },

    methods:
    {
        ...mapActions({
            update: 'adminInvoiceInclusion/update',
        }),

        async submit()
        {
            this.errors = {};
            
            const response = await this.update({
                url: `/administration/invoice/${this.$route.params.code}/inclusion/${this.inclusion.id}`,
                form: this.form,
            });

            if (response.status === 200)
            {
                this.calculateInvoice(response.data);
                
                this.initialize();

                this.closeModal();

                Toast.success({
                    message: 'Inclusion has been updated.'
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
            this.form.inclusion_type = this.inclusion.inclusion_type.id;
            this.form.start_date = this.inclusion.start_date;
            this.form.end_date = this.inclusion.end_date;
            this.form.name = this.inclusion.name;
            this.form.description = this.inclusion.description;
            this.form.quantity = this.inclusion.quantity;
            this.form.unit_price = this.inclusion.unit_price;
            this.form.amount = this.inclusion.amount;
            this.form.discount = this.inclusion.discount;
            this.form.tax = this.inclusion.tax;
            this.form.remarks = this.inclusion.remarks;

            this.current_amount = this.inclusion.amount;
            this.current_discount = this.inclusion.discount;
            this.current_tax = this.inclusion.tax;
        },

        calculateInvoice(data)
        {
            let currentAmount = parseFloat(this.current_amount);
            let currentLess = parseFloat(this.current_discount) + parseFloat(this.current_tax);
            let currentTotal = currentAmount - currentLess;

            let amount = parseFloat(data.amount);
            let less = parseFloat(data.discount) + parseFloat(data.tax);
            let total = amount - less;

            let totalInclusions = parseFloat(this.invoice.total_inclusions);

            totalInclusions = totalInclusions - currentTotal;
            totalInclusions = totalInclusions + total;

            this.invoice.total_inclusions = totalInclusions;
        },

        onChangeInclusionType(event)
        {
            let value = event.target.value;

            if (value == 2)
            {
                this.form.name = 'DOMAIN & HOSTING';
                this.form.unit_price = this.invoice.barangay.domain_hosting;
            }
            else if (value == 3){
                this.form.name = 'VIRTUAL STORAGE';
                this.form.unit_price = this.invoice.barangay.virtual_storage;
            }
            else if (value == 4)
            {
                this.form.name = 'BRANDING SMS';
                this.form.unit_price = this.invoice.barangay.branding_sms;
            }
            else if (value == 5)
            {
                this.form.name = 'REGULAR SMS';
                this.form.unit_price = this.invoice.barangay.regular_sms;
            }
            else
            {
                this.form.name = 'OTHER CHARGES: ';
                this.form.unit_price = 0;
            }
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },

        closeModal()
        {
            this.$parent.toggleModal('update', false);
        },
    },

    watch:
    {
        inclusion()
        {
            this.initialize();
        },
    },
};
</script>
