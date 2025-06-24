<template>
    <div class="ap-animate ap-animate-fade-in">

        <p class="ap-text-italic">
            Note: Tick the checkbox to include and edit the form.
        </p>

        <ap-grid>
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">

                <div class="ap-margin-small-top">
                    <label for="create-option-show-punong-barangay" class="ap-text-bold ap-text-primary">
                        <input class="ap-checkbox" id="create-option-show-punong-barangay" type="checkbox"
                            :true-value="1"
                            :false-value="0"
                            v-model="form.options.show_punong_barangay">
                        <span class="ap-margin-small-left">
                            SHOW PUNONG BARANGAY
                        </span>
                    </label>
                </div>
                
                <div class="ap-margin-xsmall-top"
                    :class="{ 'ap-opacity' : !form.options.show_punong_barangay}">
                    <select class="ap-select"
                        v-if="!isLoading('officials')"
                        @change="onSelectOption($event, 'punong_barangay', 'officials')"
                        v-model="selectedPunongBarangay"
                        :disabled="!form.options.show_punong_barangay">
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
                    :class="{ 'ap-opacity' : !form.options.show_punong_barangay}"
                    type="text"
                    :required="true"
                    :readonly="!form.options.show_punong_barangay"
                    :label="'* Full Name'"
                    v-model="form.committees.punong_barangay_name"
                    :error="hasError('committees.punong_barangay_name') ? errors['committees.punong_barangay_name'][0] : ''" />

                <ap-input
                    :class="{ 'ap-opacity' : !form.options.show_punong_barangay}"
                    type="text"
                    :required="true"
                    :readonly="!form.options.show_punong_barangay"
                    :label="'* Position'"
                    v-model="form.committees.punong_barangay_position"
                    :error="hasError('committees.punong_barangay_position') ? errors['committees.punong_barangay_position'][0] : ''" />
            </div>
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">

                <div class="ap-margin-small-top">
                    <label for="create-option-show-barangay-secretary" class="ap-text-bold ap-text-primary">
                        <input class="ap-checkbox" id="create-option-show-barangay-secretary" type="checkbox"
                            :true-value="1"
                            :false-value="0"
                            v-model="form.options.show_barangay_secretary">
                        <span class="ap-margin-small-left">
                            SHOW BARANGAY SECRETARY
                        </span>
                    </label>
                </div>

                <div class="ap-margin"
                    :class="{ 'ap-opacity' : !form.options.show_barangay_secretary}">
                    <select class="ap-select"
                        v-if="!isLoading('officials')"
                        @change="onSelectOption($event, 'barangay_secretary', 'officials')"
                        v-model="selectedBarangaySecretary"
                        :disabled="!form.options.show_barangay_secretary">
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
                    :class="{ 'ap-opacity' : !form.options.show_barangay_secretary}"
                    type="text"
                    :required="true"
                    :readonly="!form.options.show_barangay_secretary"
                    :label="'* Full Name'"
                    v-model="form.committees.barangay_secretary_name"
                    :error="hasError('committees.barangay_secretary_name') ? errors['committees.barangay_secretary_name'][0] : ''" />

                <ap-input
                    :class="{ 'ap-opacity' : !form.options.show_barangay_secretary}"
                    type="text"
                    :required="true"
                    :readonly="!form.options.show_barangay_secretary"
                    :label="'* Position'"
                    v-model="form.committees.barangay_secretary_position"
                    :error="hasError('committees.barangay_secretary_position') ? errors['committees.barangay_secretary_position'][0] : ''" />
            </div>
        </ap-grid>

        <ap-grid :gutter="'small'">
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">

                <div class="ap-margin-small-top">
                    <label for="create-option-show-lupon-chairman" class="ap-text-bold ap-text-primary">
                        <input class="ap-checkbox" id="create-option-show-lupon-chairman" type="checkbox"
                            :true-value="1"
                            :false-value="0"
                            v-model="form.options.show_lupon_chairman">
                        <span class="ap-margin-small-left">
                            SHOW LUPON CHAIRMAN
                        </span>
                    </label>
                </div>

                <div class="ap-margin"
                    :class="{ 'ap-opacity' : !form.options.show_lupon_chairman}">
                    <select class="ap-select"
                        v-if="!isLoading('officials')"
                        @change="onSelectOption($event, 'lupon_chairman', 'officials')"
                        v-model="selectedLuponChairman"
                        :disabled="!form.options.show_lupon_chairman">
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
                    :class="{ 'ap-opacity' : !form.options.show_lupon_chairman}"
                    type="text"
                    :readonly="!form.options.show_lupon_chairman"
                    :label="'Full Name'"
                    v-model="form.committees.lupon_chairman_name"
                    :error="hasError('committees.lupon_chairman_name') ? errors['committees.lupon_chairman_name'][0] : ''" />

                <ap-input
                    :class="{ 'ap-opacity' : !form.options.show_lupon_chairman}"
                    type="text"
                    :readonly="!form.options.show_lupon_chairman"
                    :label="'Position'"
                    v-model="form.committees.lupon_chairman_position"
                    :error="hasError('committees.lupon_chairman_position') ? errors['committees.lupon_chairman_position'][0] : ''" />
            </div>
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">

                <div class="ap-margin-small-top">
                    <label for="create-option-show-lupon-secretary" class="ap-text-bold ap-text-primary">
                        <input class="ap-checkbox" id="create-option-show-lupon-secretary" type="checkbox"
                            :true-value="1"
                            :false-value="0"
                            v-model="form.options.show_lupon_secretary">
                        <span class="ap-margin-small-left">
                            SHOW LUPON SECRETARY
                        </span>
                    </label>
                </div>

                <div class="ap-margin"
                    :class="{ 'ap-opacity' : !form.options.show_lupon_secretary}">
                    <select class="ap-select"
                        v-if="!isLoading('officials')"
                        @change="onSelectOption($event, 'lupon_secretary', 'officials')"
                        v-model="selectedLuponSecretary"
                        :disabled="!form.options.show_lupon_secretary">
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
                    :class="{ 'ap-opacity' : !form.options.show_lupon_secretary}"
                    type="text"
                    :readonly="!form.options.show_lupon_secretary"
                    :label="'Full Name'"
                    v-model="form.committees.lupon_secretary_name"
                    :error="hasError('committees.lupon_secretary_name') ? errors['committees.lupon_secretary_name'][0] : ''" />

                <ap-input
                    :class="{ 'ap-opacity' : !form.options.show_lupon_secretary}"
                    type="text"
                    :readonly="!form.options.show_lupon_secretary"
                    :label="'Position'"
                    v-model="form.committees.lupon_secretary_position"
                    :error="hasError('committees.lupon_secretary_position') ? errors['committees.lupon_secretary_position'][0] : ''" />
            </div>
        </ap-grid>

        <ap-grid :gutter="'small'">
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">

                <div class="ap-margin-small-top">
                    <label for="create-option-show-pangkat-chairman" class="ap-text-bold ap-text-primary">
                        <input class="ap-checkbox" id="create-option-show-pangkat-chairman" type="checkbox"
                            :true-value="1"
                            :false-value="0"
                            v-model="form.options.show_pangkat_chairman">
                        <span class="ap-margin-small-left">
                            SHOW PANGKAT CHAIRMAN
                        </span>
                    </label>
                </div>

                <div class="ap-margin"
                    :class="{ 'ap-opacity' : !form.options.show_pangkat_chairman}">
                    <select class="ap-select"
                        v-if="!isLoading('members')"
                        @change="onSelectOption($event, 'pangkat_chairman', 'members')"
                        v-model="selectedPangkatChairman"
                        :disabled="!form.options.show_pangkat_chairman">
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
                    :class="{ 'ap-opacity' : !form.options.show_pangkat_chairman}"
                    type="text"
                    :readonly="!form.options.show_pangkat_chairman"
                    :label="'Full Name'"
                    v-model="form.committees.pangkat_chairman_name"
                    :error="hasError('committees.pangkat_chairman_name') ? errors['committees.pangkat_chairman_name'][0] : ''" />

                <ap-input
                    :class="{ 'ap-opacity' : !form.options.show_pangkat_chairman}"
                    type="text"
                    :readonly="!form.options.show_pangkat_chairman"
                    :label="'Position'"
                    v-model="form.committees.pangkat_chairman_position"
                    :error="hasError('committees.pangkat_chairman_position') ? errors['committees.pangkat_chairman_position'][0] : ''" />
            </div>
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                
                <div class="ap-margin-small-top">
                    <label for="create-option-show-pangkat-secretary" class="ap-text-bold ap-text-primary">
                        <input class="ap-checkbox" id="create-option-show-pangkat-secretary" type="checkbox"
                            :true-value="1"
                            :false-value="0"
                            v-model="form.options.show_pangkat_secretary">
                        <span class="ap-margin-small-left">
                            SHOW PANGKAT SECRETARY
                        </span>
                    </label>
                </div>

                <div class="ap-margin"
                    :class="{ 'ap-opacity' : !form.options.show_pangkat_secretary}">
                    <select class="ap-select"
                        v-if="!isLoading('members')"
                        @change="onSelectOption($event, 'pangkat_secretary', 'members')"
                        v-model="selectedPangkatSecretary"
                        :disabled="!form.options.show_pangkat_secretary">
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
                    :class="{ 'ap-opacity' : !form.options.show_pangkat_secretary}"
                    type="text"
                    :readonly="!form.options.show_pangkat_secretary"
                    :label="'Full Name'"
                    v-model="form.committees.pangkat_secretary_name"
                    :error="hasError('committees.pangkat_secretary_name') ? errors['committees.pangkat_secretary_name'][0] : ''" />

                <ap-input
                    :class="{ 'ap-opacity' : !form.options.show_pangkat_secretary}"
                    type="text"
                    :readonly="!form.options.show_pangkat_secretary"
                    :label="'Position'"
                    v-model="form.committees.pangkat_secretary_position"
                    :error="hasError('committees.pangkat_secretary_position') ? errors['committees.pangkat_secretary_position'][0] : ''" />
            </div>
            
        </ap-grid>

        <ap-grid :gutter="'small'">
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                
                <div class="ap-margin-small-top">
                    <label for="create-option-show-pangkat-member" class="ap-text-bold ap-text-primary">
                        <input class="ap-checkbox" id="create-option-show-pangkat-member" type="checkbox"
                            :true-value="1"
                            :false-value="0"
                            v-model="form.options.show_pangkat_member">
                        <span class="ap-margin-small-left">
                            SHOW PANGKAT MEMBER
                        </span>
                    </label>
                </div>

                <div class="ap-margin"
                    :class="{ 'ap-opacity' : !form.options.show_pangkat_member}">
                    <select class="ap-select"
                        v-if="!isLoading('members')"
                        @change="onSelectOption($event, 'pangkat_member', 'members')"
                        v-model="selectedPangkatMember"
                        :disabled="!form.options.show_pangkat_member">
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
                    :class="{ 'ap-opacity' : !form.options.show_pangkat_member}"
                    type="text"
                    :readonly="!form.options.show_pangkat_member"
                    :label="'Full Name'"
                    v-model="form.committees.pangkat_member_name"
                    :error="hasError('committees.pangkat_member_name') ? errors['committees.pangkat_member_name'][0] : ''" />

                <ap-input
                    :class="{ 'ap-opacity' : !form.options.show_pangkat_member}"
                    type="text"
                    :readonly="!form.options.show_pangkat_member"
                    :label="'Position'"
                    v-model="form.committees.pangkat_member_position"
                    :error="hasError('committees.pangkat_member_position') ? errors['committees.pangkat_member_position'][0] : ''" />
            </div>
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                
                <div class="ap-margin-small-top">
                    <label for="create-option-show-warrant-officer" class="ap-text-bold ap-text-primary">
                        <input class="ap-checkbox" id="create-option-show-warrant-officer" type="checkbox"
                            :true-value="1"
                            :false-value="0"
                            v-model="form.options.show_warrant_officer">
                        <span class="ap-margin-small-left">
                            SHOW WARRANT OFFICER
                        </span>
                    </label>
                </div>

                <div class="ap-margin"
                    :class="{ 'ap-opacity' : !form.options.show_warrant_officer}">
                    <select class="ap-select"
                        v-if="!isLoading('officers')"
                        @change="onSelectOption($event, 'warrant_officer', 'officers')"
                        v-model="selectedWarrantOfficer"
                        :disabled="!form.options.show_warrant_officer">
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
                    :class="{ 'ap-opacity' : !form.options.show_warrant_officer}"
                    type="text"
                    :readonly="!form.options.show_warrant_officer"
                    :label="'Full Name'"
                    v-model="form.committees.warrant_officer_name"
                    :error="hasError('committees.warrant_officer_name') ? errors['committees.warrant_officer_name'][0] : ''" />

                <ap-input
                    :class="{ 'ap-opacity' : !form.options.show_warrant_officer}"
                    type="text"
                    :readonly="!form.options.show_warrant_officer"
                    :label="'Position'"
                    v-model="form.committees.warrant_officer_position"
                    :error="hasError('committees.warrant_officer_position') ? errors['committees.warrant_officer_position'][0] : ''" />
            </div>
        </ap-grid>
    </div>
</template>

<script>
import { mapGetters } from 'vuex';

export default
{
    data()
    {
        return {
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
        
        brgyCase()
        {
            return this.$parent.$data.brgyCase;
        },

        brgyCaseLoading()
        {
            return this.$parent.$data.brgyCaseLoading;
        },

        template()
        {
            return this.$parent.$data.template;
        },

        templateLoading()
        {
            return this.$parent.$data.templateLoading;
        },

        submitLoading()
        {
            return this.$parent.$data.submitLoading;
        },

        form()
        {
            return this.$parent.$data.form;
        }
    },

    methods:
    {
        onSelectOption(event, formName, listName)
        {
            let id = event.target.value;

            let selected = this[listName].find(row => row.id == id);

            if (selected)
            {
                this.form['committees'][`${formName}_name`] = selected.name;
            }
        },

        hasError(name = null)
        {
            return this.$parent.hasError(name);
        },
    },
};
</script>

<style scoped>
    .ap-opacity {
        opacity: 0.5
    }
</style>