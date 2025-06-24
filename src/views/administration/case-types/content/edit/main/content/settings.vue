<template>
    <div class="ap-margin-medium-top">
        <ap-grid :gutter="'small'">

            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <p class="ap-text-bold ap-text-primary">
                    DOCUMENT SETTINGS
                </p>

                <div class="ap-margin-small-top">
                    <label for="create-option-show-case-full-header">
                        <input class="ap-checkbox" id="create-option-show-case-full-header" type="checkbox"
                            :true-value="1"
                            :false-value="0"
                            v-model="form.options.show_case_full_header">
                        <span class="ap-margin-small-left">
                            SHOW CASE FULL HEADER
                        </span>
                    </label>
                </div>
            </div>

            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <p class="ap-text-bold ap-text-primary">
                    COMMITTEE SETTINGS
                </p>

                <div class="ap-margin-small-top"
                    v-if="!isLoading('edit')">
                    <label for="update-option-show-punong-barangay">
                        <input class="ap-checkbox" id="update-option-show-punong-barangay" type="checkbox"
                            :true-value="1"
                            :false-value="0"
                            v-model="form.options.show_punong_barangay">
                        <span class="ap-margin-small-left">
                            SHOW PUNONG BARANGAY
                        </span>
                    </label>
                </div>
                <div class="ap-margin-small-top"
                    v-else>
                    <ap-placeholder
                        :size="'medium'" />
                </div>

                <div class="ap-margin-small-top"
                    v-if="!isLoading('edit')">
                    <label for="update-option-show-barangay-secretary">
                        <input class="ap-checkbox" id="update-option-show-barangay-secretary" type="checkbox"
                            :true-value="1"
                            :false-value="0"
                            v-model="form.options.show_barangay_secretary">
                        <span class="ap-margin-small-left">
                            SHOW BARANGAY SECRETARY
                        </span>
                    </label>
                </div>
                <div class="ap-margin-small-top"
                    v-else>
                    <ap-placeholder
                        :size="'medium'" />
                </div>

                <div class="ap-margin-small-top"
                    v-if="!isLoading('edit')">
                    <label for="update-option-show-lupon-chairman">
                        <input class="ap-checkbox" id="update-option-show-lupon-chairman" type="checkbox"
                            :true-value="1"
                            :false-value="0"
                            v-model="form.options.show_lupon_chairman">
                        <span class="ap-margin-small-left">
                            SHOW LUPON CHAIRMAN
                        </span>
                    </label>
                </div>
                <div class="ap-margin-small-top"
                    v-else>
                    <ap-placeholder
                        :size="'medium'" />
                </div>

                <div class="ap-margin-small-top"
                    v-if="!isLoading('edit')">
                    <label for="update-option-show-lupon-secretary">
                        <input class="ap-checkbox" id="update-option-show-lupon-secretary" type="checkbox"
                            :true-value="1"
                            :false-value="0"
                            v-model="form.options.show_lupon_secretary">
                        <span class="ap-margin-small-left">
                            SHOW LUPON SECRETARY
                        </span>
                    </label>
                </div>
                <div class="ap-margin-small-top"
                    v-else>
                    <ap-placeholder
                        :size="'medium'" />
                </div>

                <div class="ap-margin-small-top"
                    v-if="!isLoading('edit')">
                    <label for="update-option-show-pangkat-chairman">
                        <input class="ap-checkbox" id="update-option-show-pangkat-chairman" type="checkbox"
                            :true-value="1"
                            :false-value="0"
                            v-model="form.options.show_pangkat_chairman">
                        <span class="ap-margin-small-left">
                            SHOW PANGKAT CHAIRMAN
                        </span>
                    </label>
                </div>
                <div class="ap-margin-small-top"
                    v-else>
                    <ap-placeholder
                        :size="'medium'" />
                </div>

                <div class="ap-margin-small-top"
                    v-if="!isLoading('edit')">
                    <label for="update-option-show-pangkat-secretary">
                        <input class="ap-checkbox" id="update-option-show-pangkat-secretary" type="checkbox"
                            :true-value="1"
                            :false-value="0"
                            v-model="form.options.show_pangkat_secretary">
                        <span class="ap-margin-small-left">
                            SHOW PANGKAT SECRETARY
                        </span>
                    </label>
                </div>
                <div class="ap-margin-small-top"
                    v-else>
                    <ap-placeholder
                        :size="'medium'" />
                </div>

                <div class="ap-margin-small-top"
                    v-if="!isLoading('edit')">
                    <label for="update-option-show-pangkat-member">
                        <input class="ap-checkbox" id="update-option-show-pangkat-member" type="checkbox"
                            :true-value="1"
                            :false-value="0"
                            v-model="form.options.show_pangkat_member">
                        <span class="ap-margin-small-left">
                            SHOW PANGKAT MEMBER
                        </span>
                    </label>
                </div>
                <div class="ap-margin-small-top"
                    v-else>
                    <ap-placeholder
                        :size="'medium'" />
                </div>

                <div class="ap-margin-small-top"
                    v-if="!isLoading('edit')">
                    <label for="update-option-show-warrant-officer">
                        <input class="ap-checkbox" id="update-option-show-warrant-officer" type="checkbox"
                            :true-value="1"
                            :false-value="0"
                            v-model="form.options.show_warrant_officer">
                        <span class="ap-margin-small-left">
                            SHOW WARRANT OFFICER
                        </span>
                    </label>
                </div>
                <div class="ap-margin-small-top"
                    v-else>
                    <ap-placeholder
                        :size="'medium'" />
                </div>

            </div>
        </ap-grid>
    </div>
</template>

<script>
import { mapGetters } from 'vuex';

export default
{
    computed:
    {
        ...mapGetters({
            form: 'adminCaseType/editForm',
            isLoading: 'adminCaseType/isLoading',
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
        hasError(name = null)
        {
            return this.$parent.hasError(name);
        },
    },
};
</script>