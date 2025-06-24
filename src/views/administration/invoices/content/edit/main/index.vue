<template>
    <div class="ap-margin-auto ap-width-xxlarge ap-margin-top">
        <div class="card card-body ap-padding border-top border-primary border-0 border-4">
            <div>
                <label >Fill-out the form appropriately.</label>
            </div>
            
            <form class="ap-form-stacked ap-margin-top"
                @submit.prevent="submit()">
                <fieldset class="ap-fieldset">

                    <div class="ap-card ap-card-body ap-card-small ap-card-default">
                        <div class="ap-text-center">
                            <p class="ap-text-bold ap-text-underline ap-text-center">
                                BILLING NO.
                            </p>
                            <h4 class="ap-text-bold"
                                v-if="!isLoading('edit')">
                                {{form.invoice_no}}
                            </h4>
                            <ap-placeholder
                                v-else
                                :size="'medium'" />
                        </div>

                    </div>

                    <div class="ap-margin-medium-top">
                        <ap-grid :gutter="'small'">
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <ap-input
                                    v-if="!isLoading('edit')"
                                    type="date"
                                    :required="true"
                                    :readonly="isLoading('update')"
                                    :label="'* Date of Billing'"
                                    v-model="form.invoice_date"
                                    :error="hasError('invoice_date') ? errors.invoice_date[0] : ''"/>
                                <div v-else>
                                    <label class="ap-form-label ap-text-bold">
                                        * Date of Billing
                                    </label>
                                    <ap-placeholder
                                        :size="'medium'" />
                                </div>
                            </div>
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <ap-input
                                    v-if="!isLoading('edit')"
                                    type="date"
                                    :required="true"
                                    :readonly="isLoading('update')"
                                    :label="'* Due Date'"
                                    v-model="form.invoice_due_date"
                                    :error="hasError('invoice_due_date') ? errors.invoice_due_date[0] : ''"/>
                                <div v-else>
                                    <label class="ap-form-label ap-text-bold">
                                        * Due Date
                                    </label>
                                    <ap-placeholder
                                        :size="'medium'" />
                                </div>
                            </div>
                        </ap-grid>

                        <p class="ap-text-bold ap-text-italic ap-margin-top">
                            BILLING PERIOD
                        </p>
                        <ap-grid :gutter="'small'">
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <ap-input
                                    v-if="!isLoading('edit')"
                                    type="date"
                                    :required="true"
                                    :readonly="isLoading('update')"
                                    :label="'* Start Date'"
                                    v-model="form.start_date"
                                    :error="hasError('start_date') ? errors.start_date[0] : ''"/>
                                <div v-else>
                                    <label class="ap-form-label ap-text-bold">
                                        * Start Date
                                    </label>
                                    <ap-placeholder
                                        :size="'medium'" />
                                </div>
                            </div>
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <ap-input
                                    v-if="!isLoading('edit')"
                                    type="date"
                                    :required="true"
                                    :readonly="isLoading('update')"
                                    :label="'* End Date'"
                                    v-model="form.end_date"
                                    :error="hasError('end_date') ? errors.end_date[0] : ''"/>
                                <div v-else>
                                    <label class="ap-form-label ap-text-bold">
                                        * End Date
                                    </label>
                                    <ap-placeholder
                                        :size="'medium'" />
                                </div>
                            </div>
                        </ap-grid>
                        
                        <ap-grid :gutter="'small'">
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <ap-input
                                    v-if="!isLoading('edit')"
                                    type="text"
                                    :readonly="isLoading('update')"
                                    :label="'Issued Invoice No.'"
                                    :placeholder="'ex. 2001001'"
                                    v-model="form.issued_invoice_no"
                                    :error="hasError('issued_invoice_no') ? errors.issued_invoice_no[0] : ''"/>
                                <div v-else>
                                    <label class="ap-form-label ap-text-bold">
                                        Issued Invoice No.
                                    </label>
                                    <ap-placeholder
                                        :size="'medium'" />
                                </div>
                            </div>
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <ap-input
                                    v-if="!isLoading('edit')"
                                    type="text"
                                    :readonly="isLoading('update')"
                                    :label="'Issued OR No.'"
                                    :placeholder="'ex. 2001001'"
                                    v-model="form.issued_or_no"
                                    :error="hasError('issued_or_no') ? errors.issued_or_no[0] : ''"/>
                                <div v-else>
                                    <label class="ap-form-label ap-text-bold">
                                        Issued OR No.
                                    </label>
                                    <ap-placeholder
                                        :size="'medium'" />
                                </div>
                            </div>
                        </ap-grid>

                        <div class="ap-margin-small-top">
                            <label class="ap-form-label ap-text-bold"
                                :class="{ 'ap-text-danger': hasError('remarks') }">
                                Other Remarks
                            </label>

                            <textarea
                                v-if="!isLoading('edit')"
                                cols="30"
                                rows="5"
                                class="ap-textarea ap-textarea-message"
                                placeholder="enter your remarks here..."
                                v-model="form.remarks">
                            </textarea>
                            <ap-placeholder
                                v-else
                                :size="'medium'" />

                            <small class="ap-text-bold ap-text-danger"
                                v-if="hasError('remarks')">
                                {{errors.remarks[0]}}
                            </small>
                        </div>

                        <div class="ap-margin-top">

                            <ap-grid :gutter="'small'">
                                <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                    <p class="ap-text-bold ap-text-primary">
                                        LEFT REPRESENTATIVE
                                    </p>

                                    <ap-grid :gutter="'small'"
                                        class="ap-flex-middle"
                                        v-if="!isLoading('edit')">
                                        <div class="ap-width-1-1@s ap-width-4-5@m ap-width-4-5@l"
                                            :class="{ 'ap-opacity': !form.show_left_representative }">
                                            <label class="ap-text-bold ap-form-label">
                                                {{`${form.show_left_representative?'* ':''}Left Representative`}}
                                            </label>
                                        </div>
                                        <div class="ap-width-1-1@s ap-width-1-5@m ap-width-1-5@l">
                                            <div class="ap-text-center">
                                                <input class="ap-checkbox" id="update-show-left-representative" type="checkbox"
                                                    :true-value="1"
                                                    :false-value="0"
                                                    v-model="form.show_left_representative">
                                            </div>
                                        </div>
                                    </ap-grid>
                                    <div class="ap-margin-xsmall-top">
                                        <small class="ap-text-bold ap-text-danger"
                                            v-if="hasError('show_left_representative')">
                                            <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                                            {{errors['show_left_representative'][0]}}
                                        </small>
                                    </div>

                                    <div class="ap-margin">
                                        <select class="ap-select"
                                            v-if="!isLoading('accounts')"
                                            @change="selectAccount"
                                            v-model="selectedAccountId">
                                            <option :value="''" disabled>-- select account --</option>
                                            <option
                                                v-for="(item, index) in accounts"
                                                :key="index"
                                                :value="item.id">
                                                {{item.account.full_name}}
                                            </option>
                                        </select>
                                        <ap-placeholder
                                            v-else
                                            :size="'medium'"/>
                                    </div>

                                    <ap-input
                                        v-if="!isLoading('edit')"
                                        type="text"
                                        :required="form.show_left_representative"
                                        :readonly="isLoading('store')"
                                        :label="'* Name'"
                                        v-model="form.left_representative_name"
                                        :error="hasError('left_representative_name') ? errors.left_representative_name[0] : ''"/>
                                    <div v-else>
                                        <label class="ap-form-label ap-text-bold">
                                            Name
                                        </label>
                                        <ap-placeholder
                                            :size="'medium'" />
                                    </div>

                                    <ap-input
                                        v-if="!isLoading('edit')"
                                        type="text"
                                        :required="form.show_left_representative"
                                        :readonly="isLoading('store')"
                                        :label="'* Position'"
                                        v-model="form.left_representative_position"
                                        :error="hasError('left_representative_position') ? errors.left_representative_position[0] : ''"/>
                                    <div v-else>
                                        <label class="ap-form-label ap-text-bold">
                                            Position
                                        </label>
                                        <ap-placeholder
                                            :size="'medium'" />
                                    </div>
                                </div>
                                <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                    <p class="ap-text-bold ap-text-primary">
                                        RIGHT REPRESENTATIVE
                                    </p>

                                    <ap-grid :gutter="'small'"
                                        class="ap-flex-middle"
                                        v-if="!isLoading('edit')">
                                        <div class="ap-width-1-1@s ap-width-4-5@m ap-width-4-5@l"
                                            :class="{ 'ap-opacity': !form.show_right_representative }">
                                            <label class="ap-text-bold ap-form-label">
                                                {{`${form.show_right_representative?'* ':''}Right Representative`}}
                                            </label>
                                        </div>
                                        <div class="ap-width-1-1@s ap-width-1-5@m ap-width-1-5@l">
                                            <div class="ap-text-center">
                                                <input class="ap-checkbox" id="create-show-right-representative" type="checkbox"
                                                    :true-value="1"
                                                    :false-value="0"
                                                    v-model="form.show_right_representative">
                                            </div>
                                        </div>
                                    </ap-grid>
                                    <div class="ap-margin-xsmall-top">
                                        <small class="ap-text-bold ap-text-danger"
                                            v-if="hasError('show_right_representative')">
                                            <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                                            {{errors['show_right_representative'][0]}}
                                        </small>
                                    </div>

                                    <div class="ap-margin">
                                        <select class="ap-select"
                                            v-if="!isLoading('officials')"
                                            @change="selectOfficial"
                                            v-model="selectedOfficialId">
                                            <option :value="''" disabled>-- select official --</option>
                                            <option
                                                v-for="(item, index) in officials"
                                                :key="index"
                                                :value="item.id">
                                                {{item.prefix.toUpperCase()}} {{item.name.toUpperCase()}}
                                            </option>
                                        </select>
                                        <ap-placeholder
                                            v-else
                                            :size="'medium'"/>
                                    </div>

                                    <ap-input
                                        v-if="!isLoading('edit')"
                                        type="text"
                                        :required="form.show_right_representative"
                                        :readonly="isLoading('store')"
                                        :label="'* Name'"
                                        v-model="form.right_representative_name"
                                        :error="hasError('right_representative_name') ? errors.right_representative_name[0] : ''"/>
                                    <div v-else>
                                        <label class="ap-form-label ap-text-bold">
                                            Name
                                        </label>
                                        <ap-placeholder
                                            :size="'medium'" />
                                    </div>

                                    <ap-input
                                        v-if="!isLoading('edit')"
                                        type="text"
                                        :required="form.show_right_representative"
                                        :readonly="isLoading('store')"
                                        :label="'* Position'"
                                        v-model="form.right_representative_position"
                                        :error="hasError('right_representative_position') ? errors.right_representative_position[0] : ''"/>
                                    <div v-else>
                                        <label class="ap-form-label ap-text-bold">
                                            Position
                                        </label>
                                        <ap-placeholder
                                            :size="'medium'" />
                                    </div>
                                </div>
                            </ap-grid>
                        </div>
                    </div>

                </fieldset>

                
                <div class="ap-margin ap-text-right"
                    v-if="!isLoading('edit')">
                    <router-link
                        v-if="!isLoading('update')"
                        class="ap-button ap-button-default ap-button-full-rounded ap-margin-small-right"
                        :to="`/administration/invoices/${$route.params.code}`">
                        Cancel
                    </router-link>
                    <ap-button
                        type="submit"
                        :color="'primary'"
                        :rounded="true"
                        :loading="isLoading('update')">
                        Submit
                    </ap-button>
                </div>
            </form>
        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import { Form, Toast, Dater } from '@/utils';

export default
{
    name: 'Main',

    data()
    {
        return {
            errors: {},

            selectedAccountId: '',
            selectedOfficialId: '',
        };
    },

    created()
    {
        window.scrollTo(0,0);

        this.loadForm();
    },

    computed:
    {
        ...mapGetters({
            form: 'adminInvoice/editForm',
            isLoading: 'adminInvoice/isLoading',
            accounts: 'adminTemplate/accounts',
            officials: 'adminTemplate/officials',
        }),
    },

    methods:
    {
        ...mapActions({
            edit: 'adminInvoice/edit',
            update: 'adminInvoice/update',
            loadPrerequisite: 'adminInvoice/loadPrerequisite'
        }),

        async loadForm()
        {
            const response = await this.edit(`/administration/invoice/${this.$route.params.code}/edit`);

            if (response.status == 200)
            {
                this.barangay = response.data.barangay;
            }
        },

        async submit()
        {
            this.errors = {};
            
            const response = await this.update({
                url: `/administration/invoice/${this.$route.params.code}`,
                form: this.form,
            });

            if (response.status === 200)
            {
                Toast.success({
                    message: 'Billing has been updated.'
                });

                this.$router.push(`/administration/invoices/${response.data.slug.code}`);
            }
            else if (response.status === 422)
            {
                this.errors = response.data.errors;

                Toast.error({
                    message: 'Kindly double check your form.'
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

        async loadAccounts()
        {
            if (!this.form.barangayCode) return false;

            this.loadPrerequisite({
                url: `/administration/invoice/accounts/${this.form.barangay.slug.code}`,
                action: 'accounts'
            });
        },

        async loadOfficials()
        {
            if (!this.form.barangayCode) return false;

            this.loadPrerequisite({
                url: `/administration/invoice/officials/${this.form.barangay.slug.code}`,
                action: 'officials'
            });
        },

        selectAccount(event)
        {
            let id = event.target.value;

            let account = this.accounts.find(row => row.id == id);

            if (account)
            {
                this.form.left_representative_name = account.account.full_name;
                this.form.left_representative_position = account.barangay_position.name;
            }
        },

        selectOfficial(event)
        {
            let id = event.target.value;

            let official = this.officials.find(row => row.id == id);

            if (official)
            {
                this.form.right_representative_name = `${official.prefix} ${official.name}`.toUpperCase();
                this.form.right_representative_position = official.position.name.toUpperCase();
                
            }
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },
    },

    watch:
    {
        form()
        {
            this.loadAccounts();

            this.loadOfficials();
        },
    }
}
</script>
