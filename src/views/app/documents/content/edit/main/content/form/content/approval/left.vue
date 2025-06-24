<template>
    <div class="ap-margin-top">
        <p class="ap-text-bold ap-text-primary">
            LEFT APPROVAL
        </p>

        <div class="ap-margin-top">
            <label class="ap-text-bold ap-text-italic ap-form-label"
                :class="{ 'ap-opacity': !form.options.with_left_approval }">
                <input
                    class="ap-checkbox ap-margin-right"
                    type="checkbox"
                    :true-value="1"
                    :false-value="0"
                    v-model="form.options.with_left_approval" />
                INCLUDE LEFT APPROVAL
            </label>
            
            <div class="ap-margin-xsmall-top">
                <small class="ap-text-bold ap-text-danger"
                    v-if="hasError('options.with_left_approval')">
                    <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                    {{errors['options.with_left_approval'][0]}}
                </small>
            </div>
        </div>

        <ap-input
            :class="{ 'ap-opacity': !form.options.with_left_approval }"
            type="text"
            :required="form.approvals.left_approval.label"
            :readonly="isLoading('edit')"
            :label="'* Approval Label'"
            :placeholder="'ex. Attested By:'"
            v-model="form.approvals.left_approval.label"
            :error="hasError('approvals.left_approval.label') ? errors['approvals.left_approval.label'][0] : ''"/>

        <ap-input
            :class="{ 'ap-opacity': !form.options.with_left_approval }"
            type="text"
            :required="form.approvals.left_approval.name"
            :readonly="isLoading('edit')"
            :label="'* Full Name'"
            :placeholder="'ex. JUAN DELA CRUZ'"
            v-model="form.approvals.left_approval.name"
            :error="hasError('approvals.left_approval.name') ? errors['approvals.left_approval.name'][0] : ''"/>
        
        <ap-input
            class="ap-margin-xsmall-top"
            :class="{ 'ap-opacity': !form.options.with_left_approval }"
            type="text"
            :required="form.approvals.left_approval.position"
            :readonly="isLoading('edit')"
            :label="'* Position'"
            :placeholder="'ex. ADMIN CLERK'"
            v-model="form.approvals.left_approval.position"
            :error="hasError('approvals.left_approval.position') ? errors['approvals.left_approval.position'][0] : ''"/>

        <div class="ap-margin-small-top">
            <label class="ap-text-bold ap-text-italic ap-form-label"
                :class="{ 'ap-opacity': !form.options.with_left_approval }">
                <input
                    class="ap-checkbox ap-margin-right"
                    
                    type="checkbox"
                    :true-value="1"
                    :false-value="0"
                    v-model="form.options.with_left_approval_signature" />
                INCLUDE APPROVAL SIGNATURE
            </label>
            
            <div class="ap-margin-xsmall-top">
                <small class="ap-text-bold ap-text-danger"
                    v-if="hasError('options.with_left_approval_signature')">
                    <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                    {{errors['options.with_left_approval_signature'][0]}}
                </small>
            </div>

            <div class="ap-margin-top"
                :class="{ 'ap-opacity': !form.options.with_left_approval || !form.options.with_left_approval_signature }">
                <ap-signature
                    :shape="'default'"
                    :src="form.left_signature"
                    :label="'RS'" />

                <div v-show="form.options.with_left_approval && form.options.with_left_approval_signature">
                    <ap-button
                        type="button"
                        :color="'warning'"
                        :size="'small'"
                        :outline="true"
                        @click="openModal('updateRightSignature')">
                        UPDATE SIGNATURE
                    </ap-button>
                </div>
            </div>
        </div>

        <div class="ap-margin-medium-top"
            v-if="!form.options.with_left_approval_substitute">
            <label class="ap-text-bold ap-text-italic ap-form-label">
                <input
                    class="ap-checkbox ap-margin-right"
                    type="checkbox"
                    :true-value="1"
                    :false-value="0"
                    v-model="form.options.with_left_approval_substitute"
                    @change="onChangeLeftApprovalSubstitute(1)" />
                INCLUDE LEFT APPROVAL SUBSTITUTE
            </label>
            <div class="ap-margin-xsmall-top">
                <small class="ap-text-bold ap-text-danger"
                    v-if="hasError('options.with_left_approval_substitute')">
                    <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                    {{errors['options.with_left_approval_substitute'][0]}}
                </small>
            </div>
        </div>

        <div class="ap-margin-medium-top"
            v-else>
            <label class="ap-text-bold ap-form-label">
                LEFT APPROVAL SUBSTITUTE
            </label>

            <div class="ap-margin-top">
                <label class="ap-text-bold ap-text-italic ap-form-label"
                    :class="{ 'ap-opacity': !form.options.with_left_approval_substitute }">
                    <input
                        class="ap-checkbox ap-margin-right"
                        type="checkbox"
                        :true-value="1"
                        :false-value="0"
                        v-model="form.options.with_left_approval_substitute"
                        @change="onChangeLeftApprovalSubstitute(0)" />
                    INCLUDE LEFT APPROVAL SUBSTITUTE
                </label>
                
                <div class="ap-margin-xsmall-top">
                    <small class="ap-text-bold ap-text-danger"
                        v-if="hasError('options.with_left_approval_substitute')">
                        <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                        {{errors['options.with_left_approval_substitute'][0]}}
                    </small>
                </div>
            </div>

            <div class="ap-margin">
                <select class="ap-select"
                    v-if="!accountsLoading"
                    @change="selectAccount"
                    v-model="selectedAccountId">
                    <option :value="''" disabled>-- select account --</option>
                    <option
                        v-for="(item, index) in accounts"
                        :key="index"
                        :value="item.id">
                        {{item.account.full_name.toUpperCase()}}
                    </option>
                </select>
                <ap-placeholder
                    v-else
                    :size="'medium'"/>

                <small class="ap-text-italic">
                    Note: You may select an account or fill-out the form below
                </small>
            </div>

            <ap-input
                :class="{ 'ap-opacity': !form.options.with_left_approval_substitute }"
                type="text"
                :required="form.approvals.left_approval_substitute.label"
                :readonly="isLoading('edit')"
                :label="'Approval Label'"
                :placeholder="'ex. Attested By:'"
                v-model="form.approvals.left_approval_substitute.label"
                :error="hasError('approvals.left_approval_substitute.label') ? errors['approvals.left_approval_substitute.label'][0] : ''"/>

            <ap-input
                :class="{ 'ap-opacity': !form.options.with_left_approval_substitute }"
                type="text"
                :required="form.approvals.left_approval_substitute.name"
                :readonly="isLoading('edit')"
                :label="'* Full Name'"
                :placeholder="'ex. JUAN DELA CRUZ'"
                v-model="form.approvals.left_approval_substitute.name"
                :error="hasError('approvals.left_approval_substitute.name') ? errors['approvals.left_approval_substitute.name'][0] : ''"/>
            
            <ap-input
                class="ap-margin-xsmall-top"
                :class="{ 'ap-opacity': !form.options.with_left_approval_substitute }"
                type="text"
                :required="form.approvals.left_approval_substitute.position"
                :readonly="isLoading('edit')"
                :label="'* Position'"
                :placeholder="'ex. ADMIN CLERK'"
                v-model="form.approvals.left_approval_substitute.position"
                :error="hasError('approvals.left_approval_substitute.position') ? errors['approvals.left_approval_substitute.position'][0] : ''"/>

            <div class="ap-margin-small-top">
                <label class="ap-text-bold ap-text-italic ap-form-label"
                    :class="{ 'ap-opacity': !form.options.with_left_approval_substitute }">
                    <input
                        class="ap-checkbox ap-margin-right"
                        
                        type="checkbox"
                        :true-value="1"
                        :false-value="0"
                        v-model="form.options.with_left_approval_substitute_signature" />
                    INCLUDE SUBSTITUTE SIGNATURE
                </label>
                
                <div class="ap-margin-xsmall-top">
                    <small class="ap-text-bold ap-text-danger"
                        v-if="hasError('options.with_left_approval_substitute_signature')">
                        <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                        {{errors['options.with_left_approval_substitute_signature'][0]}}
                    </small>
                </div>

                <div class="ap-margin-top"
                    :class="{ 'ap-opacity': !form.options.with_left_approval_substitute || !form.options.with_left_approval_substitute_signature }">
                    <ap-signature
                        :shape="'default'"
                        :src="form.left_signature_substitute"
                        :label="'LS'" />

                    <div>
                        <ap-button
                            type="button"
                            :color="'warning'"
                            :size="'small'"
                            :outline="true"
                            @click="openModal('updateLeftSignatureSubstitute')">
                            UPDATE SIGNATURE
                        </ap-button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { mapGetters } from 'vuex';

import Http from '@/services';

import { Form } from '@/utils';

export default
{
    data()
    {
        return {
            accounts: [],
            accountsLoading: false,
            selectedAccountId: '',
        };
    },

    created()
    {
        this.loadAccounts();
    },

    computed:
    {
        ...mapGetters({
            form: 'appDocument/editForm',
            isLoading: 'appDocument/isLoading',
        }),

        errors:
        {
            get()
            {
                return this.$parent.$parent.$data.errors;
            },

            set(value)
            {
                this.$parent.$parent.$data.errors = value;
            },
        },
    },

    methods:
    {
        onChangeLeftApprovalSubstitute(action)
        {
            this.form.approvals.left_approval_substitute = {
                label: '',
                name: '',
                position: '',
            };

            if (action)
            {
                this.form.options.with_left_approval_substitute = 1;
                this.form.options.with_left_approval_substitute_signature = 0;

                this.loadAccounts();
            }
            else
            {
                this.form.options.with_left_approval_substitute = 0;
                this.form.options.with_left_approval_substitute_signature = 0;
            }
        },

        async loadAccounts()
        {
            this.accountsLoading = true;

            const response = await Http.get(`/document/barangay/${this.form.barangay.slug.code}/accounts`);

            this.accountsLoading = false;

            if (response.status == 200)
            {
                this.accounts = response.data.data;
            }
        },

        selectAccount(event)
        {
            let id = event.target.value;

            let account = this.accounts.find(row => row.id == id);

            this.form.approvals.left_approval_substitute.name = account.account.full_name.toUpperCase();
            this.form.approvals.left_approval_substitute.position = account.barangay_position.name.toUpperCase();
        },

        openModal(name)
        {
            this.$parent.$parent.toggleModal(name, true);
        },
        
        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },
    },
};
</script>
