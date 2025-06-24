<template>
    <div class="ap-margin-auto ap-width-xxlarge ap-margin-top">
        <div class="card card-body ap-padding border-top border-primary border-0 border-4">

            <div>
                <label>Fill-out the form appropriately.</label>
            </div>
        
            <form class="ap-form-stacked ap-margin-top"
                @submit.prevent="submit()">
                <fieldset class="ap-fieldset">

                    <barangay-component />

                    <invoice-component />

                    <inclusions-component />

                    <representative-component />

                </fieldset>

                
                <div class="ap-margin ap-text-right">
                    <router-link
                        v-if="!isLoading('store')"
                        class="ap-button ap-button-default ap-button-full-rounded ap-margin-small-right"
                        to="/administration/invoices">
                        Cancel
                    </router-link>
                    <ap-button
                        type="submit"
                        :color="'primary'"
                        :rounded="true"
                        :loading="isLoading('store')">
                        Submit
                    </ap-button>
                </div>
            </form>

        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import Http from '@/services';

import { Form, Toast, Dater } from '@/utils';

import BarangayComponent from './content/barangay';
import InvoiceComponent from './content/invoice';
import InclusionsComponent from './content/inclusions';
import RepresentativeComponent from './content/representative';

export default
{
    name: 'Main',
    
    components:
    {
        BarangayComponent,
        InvoiceComponent,
        InclusionsComponent,
        RepresentativeComponent,
    },

    data()
    {
        return {
            errors: {},

            form:
            {
                barangayCode: '',
                invoice_date: '',
                invoice_due_date: '',
                start_date: '',
                end_date: '',
                issued_invoice_no: '',
                issued_or_no: '',
                remarks: '',
                show_left_representative: 1,
                left_representative_name: '',
                left_representative_position: 'BARANGAY TREASURER',
                show_right_representative: 0,
                right_representative_name: '',
                right_representative_position: 'PUNONG BARANGAY',

                inclusions: [],
            },

            barangay: {},
            barangayLoading: false
        };
    },

    async created()
    {
        window.scrollTo(0,0);

        await this.initialize();

        await this.loadBarangay();
    },

    computed:
    {
        ...mapGetters({
            isLoading: 'adminInvoice/isLoading',
        }),
    },

    methods:
    {
        ...mapActions({
            store: 'adminInvoice/store',
        }),

        async submit()
        {
            this.errors = {};
            
            const response = await this.store({
                url: '/administration/invoice',
                form: this.form,
            });

            if (response.status === 201)
            {
                Toast.success({
                    message: 'Invoice has been created.'
                });

                this.$router.push(`/administration/invoices/${response.data.slug.code}`);
            }
            else if (response.status === 422)
            {
                this.errors = response.data.errors;

                Toast.error({
                    message: 'Kindly double check your forms.',
                });

                window.scrollTo(0,0);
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

        async loadBarangay()
        {
            if (!this.$route.query.barangay) return false;

            this.barangayLoading = true;

            const response = await Http.get(`/administration/invoice/barangay/${this.$route.query.barangay}`);

            this.barangayLoading = false;

            if (response.status == 200)
            {
                this.form.barangayCode = response.data.slug.code;
                
                this.barangay = response.data;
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
                let message = 'Barangay not found. Please try again.';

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

        validateInclusions()
        {
            this.errors = {};

            this.form.inclusions.forEach((row, index) => {
                if (!row.inclusion_type) this.errors[`inclusions.${index}.inclusion_type`] = ['Please fill-out this required field.'];

                if (!row.start_date) this.errors[`inclusions.${index}.start_date`] = ['Please fill-out this required field.'];

                if (!row.end_date) this.errors[`inclusions.${index}.end_date`] = ['Please fill-out this required field.'];

                if (!row.name) this.errors[`inclusions.${index}.name`] = ['Please fill-out this required field.'];

                if (row.unit_price < 0) this.errors[`inclusions.${index}.unit_price`] = ['Please fill-out this required field.'];
                
                if (row.quantity < 0) this.errors[`inclusions.${index}.quantity`] = ['Please fill-out this required field.'];
            });

            return Object.keys(this.errors).length > 0;
        },

        async addInclusion()
        {
            this.errors = {};
            
            const response = await this.validateInclusions();

            if (!response)
            {
                let newObject = {
                    inclusion_type: '',
                    start_date: this.form.start_date,
                    end_date: this.form.end_date,
                    name: '',
                    description: '',
                    quantity: 1,
                    unit_price: 0,
                    amount: 0,
                    discount: 0,
                    tax: 0,
                    remarks: '',
                }

                this.form.inclusions.push(Object.assign({}, newObject));
            }
        },

        removeInclusion(index)
        {
            this.form.inclusions.splice(index, 1);
        },

        initialize()
        {
            this.errors = {};

            this.form.invoice_date = Dater.rawToday();
            this.form.invoice_due_date = Dater.addDays(30);
            this.form.start_date = '';
            this.form.end_date = '';
            this.form.issued_invoice_no = '';
            this.form.issued_or_no = '';
            this.form.show_left_representative = 1;
            this.form.left_representative_name = '';
            this.form.left_representative_position = 'BARANGAY TREASURER';
            this.form.show_right_representative = 0;
            this.form.right_representative_name = '';
            this.form.right_representative_position = 'PUNONG BARANGAY';

            this.form.inclusions = [];

            let newObject = {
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
            }
            
            this.form.inclusions.push(Object.assign({}, newObject));

            this.barangay = {};
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },
    },
};
</script>
