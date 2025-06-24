<template>
    <div class="ap-margin-top">

        <ap-grid :gutter="'small'">
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                <p class="ap-text-bold ap-text-primary">
                    LEFT REPRESENTATIVE
                </p>

                <ap-grid :gutter="'small'"
                    class="ap-flex-middle">
                    <div class="ap-width-1-1@s ap-width-4-5@m ap-width-4-5@l"
                        :class="{ 'ap-opacity': !form.show_left_representative }">
                        <label class="ap-text-bold ap-form-label">
                            {{`${form.show_left_representative?'* ':''}Left Representative`}}
                        </label>
                    </div>
                    <div class="ap-width-1-1@s ap-width-1-5@m ap-width-1-5@l">
                        <div class="ap-text-center">
                            <input class="ap-checkbox" id="create-show-left-representative" type="checkbox"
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
                    type="text"
                    :required="form.show_left_representative"
                    :readonly="isLoading('store')"
                    :label="form.show_left_representative ? '* Name' : 'Name'"
                    :placeholder="'ex. MR. JUAN DELA CRUZ'"
                    v-model="form.left_representative_name"
                    :error="hasError('left_representative_name') ? errors.left_representative_name[0] : ''"/>

                <ap-input
                    type="text"
                    :required="form.show_left_representative"
                    :readonly="isLoading('store')"
                    :label="form.show_left_representative ? '* Position' : 'Position'"
                    v-model="form.left_representative_position"
                    :error="hasError('left_representative_position') ? errors.left_representative_position[0] : ''"/>
            </div>
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                <p class="ap-text-bold ap-text-primary">
                    RIGHT REPRESENTATIVE
                </p>

                <ap-grid :gutter="'small'"
                    class="ap-flex-middle">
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
                    type="text"
                    :required="form.show_right_representative"
                    :readonly="isLoading('store')"
                    :label="form.show_right_representative ? '* Name' : 'Name'"
                    :placeholder="'ex. HON. JUAN DELA CRUZ'"
                    v-model="form.right_representative_name"
                    :error="hasError('right_representative_name') ? errors.right_representative_name[0] : ''"/>

                <ap-input
                    type="text"
                    :required="form.show_right_representative"
                    :readonly="isLoading('store')"
                    :label="form.show_right_representative ? '* Position' : 'Position'"
                    v-model="form.right_representative_position"
                    :error="hasError('right_representative_position') ? errors.right_representative_position[0] : ''"/>
            </div>
        </ap-grid>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import { Form, Dater } from '@/utils';

export default
{
    data()
    {
        return {
            selectedAccountId: '',
            selectedOfficialId: '',
        };
    },

    created()
    {
        this.loadAccounts();

        this.loadOfficials();
    },

    computed:
    {
        ...mapGetters({
            isLoading: 'adminInvoice/isLoading',
            accounts: 'adminInvoice/accounts',
            officials: 'adminInvoice/officials',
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

        barangayCode()
        {
            return this.form.barangayCode;
        },

        barangay()
        {
            return this.$parent.$data.barangay;
        }
    },

    methods:
    {
        ...mapActions({
            loadPrerequisite: 'adminInvoice/loadPrerequisite'
        }),

        async loadAccounts()
        {
            if (!this.form.barangayCode) return false;

            this.loadPrerequisite({
                url: `/administration/invoice/accounts/${this.form.barangayCode}`,
                action: 'accounts'
            });
        },

        async loadOfficials()
        {
            if (!this.form.barangayCode) return false;

            this.loadPrerequisite({
                url: `/administration/invoice/officials/${this.form.barangayCode}`,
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

        initializeRepresentative()
        {
            if(this.barangayCode)
            {
                this.form.show_left_representative = this.barangay.show_left_representative;
                this.form.left_representative_name = this.barangay.left_representative_name;
                this.form.left_representative_position = this.barangay.left_representative_position;
                this.form.show_right_representative = this.barangay.show_right_representative;
                this.form.right_representative_name = this.barangay.right_representative_name;
                this.form.right_representative_position = this.barangay.right_representative_position;
            }
            else
            {
                this.form.show_left_representative = 1;
                this.form.left_representative_name = '';
                this.form.left_representative_position = 'BARANGAY TREASURER';
                this.form.show_right_representative = 0;
                this.form.right_representative_name = '';
                this.form.right_representative_position = 'PUNONG BARANGAY';
            }
        },

        hasError(name = null)
        {
            return this.$parent.hasError(name);
        },
    },

    watch:
    {
        barangayCode()
        {
            this.loadAccounts();

            this.loadOfficials();

            this.initializeRepresentative();
        },
    }
};
</script>