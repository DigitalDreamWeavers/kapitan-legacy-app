<template>
    <div class="ap-margin-top">

        <div class="accordion" id="form-accordion">
            <div class="accordion-item">
                <h2 class="accordion-header" id="form-presiding-officers">
                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse-form-presiding-officers" aria-expanded="false" aria-controls="collapse-form-presiding-officers">

                        <span>
                            <i class="lni lni-empty-file ap-margin-right"></i> PRESIDING OFFICERS
                        </span>

                    </button>
                </h2>
                <div id="collapse-form-presiding-officers" class="accordion-collapse collapse" aria-labelledby="form-presiding-officers" data-bs-parent="#form-accordion" style="">
                    <div class="accordion-body">

                        <ap-grid :gutter="'small'">
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <p class="ap-text-primary ap-text-bold">
                                    PUNONG BARANGAY
                                </p>
                                <div class="ap-margin">
                                    <select class="ap-select"
                                        v-if="!isLoading('officials')"
                                        @change="onSelectOption($event, 'punong_barangay', 'officials')"
                                        v-model="selectedPunongBarangay">
                                        <option :value="''" disabled>-- select punong barangay --</option>
                                        <option
                                            v-for="(item, index) in officials"
                                            :key="index"
                                            :value="item.id">
                                            {{item.name}}
                                        </option>
                                    </select>
                                    <ap-placeholder
                                        v-else
                                        :size="'medium'"/>
                                </div>
                                
                                <ap-input
                                    type="text"
                                    :required="true"
                                    :readonly="isLoading('store')"
                                    :label="'* Full Name'"
                                    v-model="form.punong_barangay_name"
                                    :error="hasError('punong_barangay_name') ? errors.punong_barangay_name[0] : ''" />

                                <ap-input
                                    type="text"
                                    :required="true"
                                    :readonly="isLoading('store')"
                                    :label="'* Position'"
                                    v-model="form.punong_barangay_position"
                                    :error="hasError('punong_barangay_position') ? errors.punong_barangay_position[0] : ''" />
                            </div>
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <p class="ap-text-primary ap-text-bold">
                                    BARANGAY SECRETARY
                                </p>
                                <div class="ap-margin">
                                    <select class="ap-select"
                                        v-if="!isLoading('officials')"
                                        @change="onSelectOption($event, 'barangay_secretary', 'officials')"
                                        v-model="selectedBarangaySecretary">
                                        <option :value="''" disabled>-- select barangay secretary --</option>
                                        <option
                                            v-for="(item, index) in officials"
                                            :key="index"
                                            :value="item.id">
                                            {{item.name}}
                                        </option>
                                    </select>
                                    <ap-placeholder
                                        v-else
                                        :size="'medium'"/>
                                </div>
                                
                                <ap-input
                                    type="text"
                                    :required="true"
                                    :readonly="isLoading('store')"
                                    :label="'* Full Name'"
                                    v-model="form.barangay_secretary_name"
                                    :error="hasError('barangay_secretary_name') ? errors.barangay_secretary_name[0] : ''" />

                                <ap-input
                                    type="text"
                                    :required="true"
                                    :readonly="isLoading('store')"
                                    :label="'* Position'"
                                    v-model="form.barangay_secretary_position"
                                    :error="hasError('barangay_secretary_position') ? errors.barangay_secretary_position[0] : ''" />
                            </div>
                        </ap-grid>

                        <ap-grid :gutter="'small'">
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <p class="ap-text-primary ap-text-bold">
                                    LUPON CHAIRMAN
                                </p>
                                <div class="ap-margin">
                                    <select class="ap-select"
                                        v-if="!isLoading('officials')"
                                        @change="onSelectOption($event, 'lupon_chairman', 'officials')"
                                        v-model="selectedLuponChairman">
                                        <option :value="''" disabled>-- select lupon chairman --</option>
                                        <option
                                            v-for="(item, index) in officials"
                                            :key="index"
                                            :value="item.id">
                                            {{item.name}}
                                        </option>
                                    </select>
                                    <ap-placeholder
                                        v-else
                                        :size="'medium'"/>
                                </div>
                                
                                <ap-input
                                    type="text"
                                    :readonly="isLoading('store')"
                                    :label="'Full Name'"
                                    v-model="form.lupon_chairman_name"
                                    :error="hasError('lupon_chairman_name') ? errors.lupon_chairman_name[0] : ''" />

                                <ap-input
                                    type="text"
                                    :readonly="isLoading('store')"
                                    :label="'Position'"
                                    v-model="form.lupon_chairman_position"
                                    :error="hasError('lupon_chairman_position') ? errors.lupon_chairman_position[0] : ''" />
                            </div>
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <p class="ap-text-primary ap-text-bold">
                                    LUPON SECRETARY
                                </p>
                                <div class="ap-margin">
                                    <select class="ap-select"
                                        v-if="!isLoading('officials')"
                                        @change="onSelectOption($event, 'lupon_secretary', 'officials')"
                                        v-model="selectedLuponSecretary">
                                        <option :value="''" disabled>-- select lupon secretary --</option>
                                        <option
                                            v-for="(item, index) in officials"
                                            :key="index"
                                            :value="item.id">
                                            {{item.name}}
                                        </option>
                                    </select>
                                    <ap-placeholder
                                        v-else
                                        :size="'medium'"/>
                                </div>
                                
                                <ap-input
                                    type="text"
                                    :readonly="isLoading('store')"
                                    :label="'Full Name'"
                                    v-model="form.lupon_secretary_name"
                                    :error="hasError('lupon_secretary_name') ? errors.lupon_secretary_name[0] : ''" />

                                <ap-input
                                    type="text"
                                    :readonly="isLoading('store')"
                                    :label="'Position'"
                                    v-model="form.lupon_secretary_position"
                                    :error="hasError('lupon_secretary_position') ? errors.lupon_secretary_position[0] : ''" />
                            </div>
                        </ap-grid>

                        <ap-grid :gutter="'small'">
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <p class="ap-text-primary ap-text-bold">
                                    PANGKAT CHAIRMAN
                                </p>
                                <div class="ap-margin">
                                    <select class="ap-select"
                                        v-if="!isLoading('members')"
                                        @change="onSelectOption($event, 'pangkat_chairman', 'members')"
                                        v-model="selectedPangkatChairman">
                                        <option :value="''" disabled>-- select pangkat chairman --</option>
                                        <option
                                            v-for="(item, index) in members"
                                            :key="index"
                                            :value="item.id">
                                            {{item.name}}
                                        </option>
                                    </select>
                                    <ap-placeholder
                                        v-else
                                        :size="'medium'"/>
                                </div>
                                
                                <ap-input
                                    type="text"
                                    :readonly="isLoading('store')"
                                    :label="'Full Name'"
                                    v-model="form.pangkat_chairman_name"
                                    :error="hasError('pangkat_chairman_name') ? errors.pangkat_chairman_name[0] : ''" />

                                <ap-input
                                    type="text"
                                    :readonly="isLoading('store')"
                                    :label="'Position'"
                                    v-model="form.pangkat_chairman_position"
                                    :error="hasError('pangkat_chairman_position') ? errors.pangkat_chairman_position[0] : ''" />
                            </div>
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <p class="ap-text-primary ap-text-bold">
                                    PANGKAT SECRETARY
                                </p>
                                <div class="ap-margin">
                                    <select class="ap-select"
                                        v-if="!isLoading('members')"
                                        @change="onSelectOption($event, 'pangkat_secretary', 'members')"
                                        v-model="selectedPangkatSecretary">
                                        <option :value="''" disabled>-- select pangkat secretary --</option>
                                        <option
                                            v-for="(item, index) in members"
                                            :key="index"
                                            :value="item.id">
                                            {{item.name}}
                                        </option>
                                    </select>
                                    <ap-placeholder
                                        v-else
                                        :size="'medium'"/>
                                </div>
                                
                                <ap-input
                                    type="text"
                                    :readonly="isLoading('store')"
                                    :label="'Full Name'"
                                    v-model="form.pangkat_secretary_name"
                                    :error="hasError('pangkat_secretary_name') ? errors.pangkat_secretary_name[0] : ''" />

                                <ap-input
                                    type="text"
                                    :readonly="isLoading('store')"
                                    :label="'Position'"
                                    v-model="form.pangkat_secretary_position"
                                    :error="hasError('pangkat_secretary_position') ? errors.pangkat_secretary_position[0] : ''" />
                            </div>
                            
                        </ap-grid>

                        <ap-grid :gutter="'small'">
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <p class="ap-text-primary ap-text-bold">
                                    PANGKAT MEMBER
                                </p>
                                <div class="ap-margin">
                                    <select class="ap-select"
                                        v-if="!isLoading('members')"
                                        @change="onSelectOption($event, 'pangkat_member', 'members')"
                                        v-model="selectedPangkatMember">
                                        <option :value="''" disabled>-- select pangkat member --</option>
                                        <option
                                            v-for="(item, index) in members"
                                            :key="index"
                                            :value="item.id">
                                            {{item.name}}
                                        </option>
                                    </select>
                                    <ap-placeholder
                                        v-else
                                        :size="'medium'"/>
                                </div>
                                
                                <ap-input
                                    type="text"
                                    :readonly="isLoading('store')"
                                    :label="'Full Name'"
                                    v-model="form.pangkat_member_name"
                                    :error="hasError('pangkat_member_name') ? errors.pangkat_member_name[0] : ''" />

                                <ap-input
                                    type="text"
                                    :readonly="isLoading('store')"
                                    :label="'Position'"
                                    v-model="form.pangkat_member_position"
                                    :error="hasError('pangkat_member_position') ? errors.pangkat_member_position[0] : ''" />
                            </div>
                            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                <p class="ap-text-primary ap-text-bold">
                                    WARRANT OFFICER
                                </p>
                                <div class="ap-margin">
                                    <select class="ap-select"
                                        v-if="!isLoading('officers')"
                                        @change="onSelectOption($event, 'warrant_officer', 'officers')"
                                        v-model="selectedWarrantOfficer">
                                        <option :value="''" disabled>-- select warrant officer --</option>
                                        <option
                                            v-for="(item, index) in officers"
                                            :key="index"
                                            :value="item.id">
                                            {{item.name}}
                                        </option>
                                    </select>
                                    <ap-placeholder
                                        v-else
                                        :size="'medium'"/>
                                </div>
                                
                                <ap-input
                                    type="text"
                                    :readonly="isLoading('store')"
                                    :label="'Full Name'"
                                    v-model="form.warrant_officer_name"
                                    :error="hasError('warrant_officer_name') ? errors.warrant_officer_name[0] : ''" />

                                <ap-input
                                    type="text"
                                    :readonly="isLoading('store')"
                                    :label="'Position'"
                                    v-model="form.warrant_officer_position"
                                    :error="hasError('warrant_officer_position') ? errors.warrant_officer_position[0] : ''" />
                            </div>
                        </ap-grid>

                    </div>
                </div>
            </div>
        </div>

            
        </div>
</template>

<script>
import { mapActions, mapGetters } from 'vuex';

import Http from '@/services';

import { Form, Toast } from '@/utils';

export default
{
    created()
    {
        this.loadOfficials();

        this.loadMembers();

        this.loadOfficers();
    },
    
    data()
    {
        return {
            errors: {},
            
            selectedPunongBarangay: '',
            selectedBarangaySecretary: '',
            selectedLuponChairman: '',
            selectedLuponSecretary: '',
            selectedPangkatChairman: '',
            selectedPangkatSecretary: '',
            selectedPangkatMember: '',
            selectedWarrantOfficer: '',
        };
    },

    computed:
    {
        ...mapGetters({
            isLoading: 'appCase/isLoading',
            officials: 'appCase/officials',
            members: 'appCase/members',
            officers: 'appCase/officers',
        }),

        form()
        {
            return this.$parent.$data.form;
        },
    },

    methods:
    {
        ...mapActions({
            loadPrerequisite: 'appCase/loadPrerequisite',
        }),

        async loadOfficials()
        {
            if (!this.form.barangayCode) return false;

            this.loadPrerequisite({
                url: `/case/officials/${this.form.barangayCode}`,
                action: 'officials'
            });
        },

        async loadMembers()
        {
            if (!this.form.barangayCode) return false;

            this.loadPrerequisite({
                url: `/case/case-members/${this.form.barangayCode}`,
                action: 'members'
            });
        },

        async loadOfficers()
        {
            if (!this.form.barangayCode) return false;

            this.loadPrerequisite({
                url: `/case/case-officers/${this.form.barangayCode}`,
                action: 'officers'
            });
        },

        onSelectOption(event, formName, listName)
        {
            let id = event.target.value;

            let selected = this[listName].find(row => row.id == id);

            if (selected)
            {
                this.form[`${formName}_name`] = selected.name;
            }
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },
    },

    watch:
    {
        'form.barangayCode'()
        {
            this.loadOfficials();

            this.loadMembers();

            this.loadOfficers();
        }
    }
};
</script>
