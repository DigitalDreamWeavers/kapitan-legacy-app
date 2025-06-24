<template>
    <div class="ap-margin-medium-top">
        <p class="ap-text-bold ap-text-primary">
            RIGHT APPROVAL
        </p>

        <div class="ap-margin-top">
            <label class="ap-text-bold ap-text-italic ap-form-label"
                :class="{ 'ap-opacity': !form.options.with_right_approval }">
                <input
                    class="ap-checkbox ap-margin-right"
                    type="checkbox"
                    :true-value="1"
                    :false-value="0"
                    v-model="form.options.with_right_approval" />
                INCLUDE RIGHT APPROVAL
            </label>
            
            <div class="ap-margin-xsmall-top">
                <small class="ap-text-bold ap-text-danger"
                    v-if="hasError('options.with_right_approval')">
                    <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                    {{errors['options.with_right_approval'][0]}}
                </small>
            </div>
        </div>

        <ap-input
            :class="{ 'ap-opacity': !form.options.with_right_approval }"
            type="text"
            :required="form.approvals.right_approval.label"
            :readonly="isLoading('edit')"
            :label="'* Approval Label'"
            :placeholder="'ex. Approved By:'"
            v-model="form.approvals.right_approval.label"
            :error="hasError('approvals.right_approval.label') ? errors['approvals.right_approval.label'][0] : ''"/>

        <ap-input
            :class="{ 'ap-opacity': !form.options.with_right_approval }"
            type="text"
            :required="form.approvals.right_approval.name"
            :readonly="isLoading('edit')"
            :label="'* Full Name'"
            :placeholder="'ex. HON. JUAN DELA CRUZ'"
            v-model="form.approvals.right_approval.name"
            :error="hasError('approvals.right_approval.name') ? errors['approvals.right_approval.name'][0] : ''"/>
        
        <ap-input
            class="ap-margin-xsmall-top"
            :class="{ 'ap-opacity': !form.options.with_right_approval }"
            type="text"
            :required="form.approvals.right_approval.position"
            :readonly="isLoading('edit')"
            :label="'* Position'"
            :placeholder="'ex. PUNONG BARANGAY'"
            v-model="form.approvals.right_approval.position"
            :error="hasError('approvals.right_approval.position') ? errors['approvals.right_approval.position'][0] : ''"/>

        <div class="ap-margin-small-top">
            <label class="ap-text-bold ap-text-italic ap-form-label"
                :class="{ 'ap-opacity': !form.options.with_right_approval }">
                <input
                    class="ap-checkbox ap-margin-right"
                    
                    type="checkbox"
                    :true-value="1"
                    :false-value="0"
                    v-model="form.options.with_right_approval_signature" />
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
                :class="{ 'ap-opacity': !form.options.with_right_approval || !form.options.with_right_approval_signature }">
                <ap-signature
                    :shape="'default'"
                    :src="form.right_signature"
                    :label="'RS'" />

                <div v-show="form.options.with_right_approval && form.options.with_right_approval_signature">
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
            v-if="!form.options.with_right_approval_substitute">
            <label class="ap-text-bold ap-text-italic ap-form-label">
                <input
                    class="ap-checkbox ap-margin-right"
                    type="checkbox"
                    :true-value="1"
                    :false-value="0"
                    v-model="form.options.with_right_approval_substitute"
                    @change="onChangeRightApprovalSubstitute(1)" />
                INCLUDE SUBSTITUTE APPROVAL (RIGHT)
            </label>
            <div class="ap-margin-xsmall-top">
                <small class="ap-text-bold ap-text-danger"
                    v-if="hasError('options.with_right_approval_substitute')">
                    <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                    {{errors['options.with_right_approval_substitute'][0]}}
                </small>
            </div>
        </div>

        <div class="ap-margin-medium-top"
            v-else>
            <label class="ap-text-bold ap-form-label">
                RIGHT APPROVAL SUBSTITUTE
            </label>

            <div class="ap-margin-top">
                <label class="ap-text-bold ap-text-italic ap-form-label"
                    :class="{ 'ap-opacity': !form.options.with_right_approval_substitute }">
                    <input
                        class="ap-checkbox ap-margin-right"
                        type="checkbox"
                        :true-value="1"
                        :false-value="0"
                        v-model="form.options.with_right_approval_substitute"
                        @change="onChangeRightApprovalSubstitute(0)" />
                    INCLUDE RIGHT APPROVAL SUBSTITUTE
                </label>
                
                <div class="ap-margin-xsmall-top">
                    <small class="ap-text-bold ap-text-danger"
                        v-if="hasError('options.with_right_approval_substitute')">
                        <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                        {{errors['options.with_right_approval_substitute'][0]}}
                    </small>
                </div>
            </div>

            <div class="ap-margin">
                <select class="ap-select"
                    v-if="!officialsLoading"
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

                <small class="ap-text-italic">
                    Note: You may select an official to fill the form below
                </small>
            </div>

            <ap-input
                :class="{ 'ap-opacity': !form.options.with_right_approval_substitute }"
                type="text"
                :required="form.approvals.right_approval_substitute.label"
                :readonly="isLoading('edit')"
                :label="'Approval Label'"
                :placeholder="'ex. Approved By:'"
                v-model="form.approvals.right_approval_substitute.label"
                :error="hasError('approvals.right_approval_substitute.label') ? errors['approvals.right_approval_substitute.label'][0] : ''"/>

            <ap-input
                :class="{ 'ap-opacity': !form.options.with_right_approval_substitute }"
                type="text"
                :required="form.approvals.right_approval_substitute.name"
                :readonly="isLoading('edit')"
                :label="'* Full Name'"
                :placeholder="'ex. JUAN DELA CRUZ'"
                v-model="form.approvals.right_approval_substitute.name"
                :error="hasError('approvals.right_approval_substitute.name') ? errors['approvals.right_approval_substitute.name'][0] : ''"/>
            
            <ap-input
                class="ap-margin-xsmall-top"
                :class="{ 'ap-opacity': !form.options.with_right_approval_substitute }"
                type="text"
                :required="form.approvals.right_approval_substitute.position"
                :readonly="isLoading('edit')"
                :label="'* Position'"
                :placeholder="'ex. PUNONG BARANGAY'"
                v-model="form.approvals.right_approval_substitute.position"
                :error="hasError('approvals.right_approval_substitute.position') ? errors['approvals.right_approval_substitute.position'][0] : ''"/>

            <div class="ap-margin-small-top">
                <label class="ap-text-bold ap-text-italic ap-form-label"
                    :class="{ 'ap-opacity': !form.options.with_right_approval_substitute }">
                    <input
                        class="ap-checkbox ap-margin-right"
                        
                        type="checkbox"
                        :true-value="1"
                        :false-value="0"
                        v-model="form.options.with_right_approval_substitute_signature" />
                    INCLUDE SUBSTITUTE SIGNATURE
                </label>
                
                <div class="ap-margin-xsmall-top">
                    <small class="ap-text-bold ap-text-danger"
                        v-if="hasError('options.with_right_approval_substitute_signature')">
                        <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                        {{errors['options.with_right_approval_substitute_signature'][0]}}
                    </small>
                </div>

                <div class="ap-margin-top"
                    :class="{ 'ap-opacity': !form.options.with_right_approval_substitute || !form.options.with_right_approval_substitute_signature }">
                    <ap-signature
                        :shape="'default'"
                        :src="form.right_signature_substitute"
                        :label="'RS'" />

                    <div>
                        <ap-button
                            type="button"
                            :color="'warning'"
                            :size="'small'"
                            :outline="true"
                            @click="openModal('updateRightSignatureSubstitute')">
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
            officials: [],
            officialsLoading: false,
            selectedOfficialId: '',
        };
    },

    created()
    {
        this.loadOfficials();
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
        onChangeRightApprovalSubstitute(action)
        {
            this.form.approvals.right_approval_substitute = {
                label: '',
                name: '',
                position: '',
            };

            if (action)
            {
                this.form.options.with_right_approval_substitute = 1;
                this.form.options.with_right_approval_substitute_signature = 0;

                this.loadOfficials();
            }
            else
            {
                this.form.options.with_right_approval_substitute = 0;
                this.form.options.with_right_approval_substitute_signature = 0;
            }
        },

        async loadOfficials()
        {
            this.officialsLoading = true;

            const response = await Http.get(`/document/barangay/${this.form.barangay.slug.code}/officials`);

            this.officialsLoading = false;

            if (response.status == 200)
            {
                this.officials = response.data.data;
            }
        },

        selectOfficial(event)
        {
            let id = event.target.value;

            let official = this.officials.find(row => row.id == id);

            this.form.approvals.right_approval_substitute.name = `${official.prefix} ${official.name}`.toUpperCase();
            this.form.approvals.right_approval_substitute.position = official.position.name.toUpperCase();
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
