<template>
    <div class="ap-margin-medium-top">
        <p class="ap-text-bold ap-text-primary">
            DOCUMENT APPROVALS
        </p>

        <ap-grid :gutter="'small'">
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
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
                    :readonly="isLoading('update')"
                    :label="'Approval Label'"
                    :placeholder="'ex. Attested By:'"
                    v-model="form.approvals.left_approval.label"
                    :error="hasError('approvals.left_approval.label') ? errors['approvals.left_approval.label'][0] : ''"/>
                <div v-else>
                    <label class="ap-form-label ap-text-bold">
                        Approval Label
                    </label>
                    <ap-placeholder
                        :size="'medium'"/>
                </div>

                <ap-input
                    v-if="!isLoading('edit')"
                    type="text"
                    :readonly="isLoading('update')"
                    :label="'Name'"
                    :placeholder="'ex. JUAN DELA CRUZ'"
                    v-model="form.approvals.left_approval.name"
                    :error="hasError('approvals.left_approval.name') ? errors['approvals.left_approval.name'][0] : ''"/>
                <div v-else>
                    <label class="ap-form-label ap-text-bold">
                        Name
                    </label>
                    <ap-placeholder
                        :size="'medium'"/>
                </div>

                <ap-input
                    v-if="!isLoading('edit')"
                    type="text"
                    :readonly="isLoading('update')"
                    :label="'Position'"
                    :placeholder="'ex. ADMIN OFFICER'"
                    v-model="form.approvals.left_approval.position"
                    :error="hasError('approvals.left_approval.position') ? errors['approvals.left_approval.position'][0] : ''"/>
                <div v-else>
                    <label class="ap-form-label ap-text-bold">
                        Position
                    </label>
                    <ap-placeholder
                        :size="'medium'"/>
                </div>
            </div>
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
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
                    :readonly="isLoading('update')"
                    :label="'Approval Label'"
                    :placeholder="'ex. Approved By:'"
                    v-model="form.approvals.right_approval.label"
                    :error="hasError('approvals.right_approval.label') ? errors['approvals.right_approval.label'][0] : ''"/>
                <div v-else>
                    <label class="ap-form-label ap-text-bold">
                        Approval Label
                    </label>
                    <ap-placeholder
                        :size="'medium'"/>
                </div>

                <ap-input
                    v-if="!isLoading('edit')"
                    type="text"
                    :readonly="isLoading('update')"
                    :label="'Name'"
                    :placeholder="'ex. HON. JUAN DELA CRUZ'"
                    v-model="form.approvals.right_approval.name"
                    :error="hasError('right_approval.name') ? errors['right_approval.name'][0] : ''"/>
                <div v-else>
                    <label class="ap-form-label ap-text-bold">
                        Name
                    </label>
                    <ap-placeholder
                        :size="'medium'"/>
                </div>

                <ap-input
                    v-if="!isLoading('edit')"
                    type="text"
                    :readonly="isLoading('update')"
                    :label="'Position'"
                    :placeholder="'ex. ADMIN OFFICER'"
                    v-model="form.approvals.right_approval.position"
                    :error="hasError('right_approval.position') ? errors['right_approval.position'][0] : ''"/>
                <div v-else>
                    <label class="ap-form-label ap-text-bold">
                        Position
                    </label>
                    <ap-placeholder
                        :size="'medium'"/>
                </div>
            </div>
        </ap-grid>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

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
            form: 'myBarangayTemplate/editForm',
            accounts: 'myBarangayTemplate/accounts',
            officials: 'myBarangayTemplate/officials',
            isLoading: 'myBarangayTemplate/isLoading',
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
    },

    methods:
    {
        ...mapActions({
            loadPrerequisite: 'myBarangayTemplate/loadPrerequisite'
        }),

        async loadAccounts()
        {
            if (!this.accounts.length)
            {
                this.loadPrerequisite({
                    url: '/my-barangay/template/accounts',
                    action: 'accounts'
                });
            }
        },

        async loadOfficials()
        {
            if (!this.officials.length)
            {
                this.loadPrerequisite({
                    url: '/my-barangay/template/officials',
                    action: 'officials'
                });
            }
        },

        selectAccount(event)
        {
            let id = event.target.value;

            let account = this.accounts.find(row => row.id == id);

            if (account)
            {
                this.form.approvals.left_approval.name = account.account.full_name;
                this.form.approvals.left_approval.position = account.barangay_position.name;
            }
        },

        selectOfficial(event)
        {
            let id = event.target.value;

            let official = this.officials.find(row => row.id == id);

            if (official)
            {
                this.form.approvals.right_approval.name = `${official.prefix} ${official.name}`.toUpperCase();
                this.form.approvals.right_approval.position = official.position.name.toUpperCase();
            }
        },

        hasError(name = null)
        {
            return this.$parent.hasError(name);
        },
    },
};
</script>
