<template>
    <div>
        <div class="ap-margin">
                <label class="ap-text-bold ap-form-label">
                    * Constituent Related
                </label>
                <select class="ap-select"
                    v-if="!isLoading('edit')"
                    @change="selectConstituentType"
                    v-model="form.constituent_type_id">
                    <option :value="''" disabled>-- select type --</option>
                    <option :value="1">FREE DOCUMENT</option>
                    <option :value="2">RESIDENT</option>
                    <option :value="3">ESTABLISHMENT</option>
                    <option :value="4">LOT/BUILDING</option>
                </select>
                <ap-placeholder
                    v-else
                    :size="'medium'"/>
            </div>

        <ap-input
            v-if="!isLoading('edit')"
            type="text"
            :required="true"
            :readonly="isLoading('update')"
            :label="'* Name of Template'"
            :placeholder="'ex. CLEARANCE'"
            v-model="form.name"
            :error="hasError('name') ? errors['name'][0] : ''"/>
        <div v-else>
            <label class="ap-form-label ap-text-bold">
                * Name of Template
            </label>
            <ap-placeholder
                :size="'medium'"/>
        </div>

        <ap-input
            v-if="!isLoading('edit')"
            type="text"
            :readonly="isLoading('update')"
            :label="'Description'"
            :placeholder="'ex. DESCRIPTION'"
            v-model="form.description"
            :error="hasError('description') ? errors['description'][0] : ''"/>
        <div v-else>
            <label class="ap-form-label ap-text-bold">
                Description
            </label>
            <ap-placeholder
                :size="'medium'"/>
        </div>
    </div>
</template>

<script>
import { mapGetters } from 'vuex';

export default 
{
    data()
    {
        return {
            selectedDocumentCode: '',
        };
    },

    computed:
    {
        ...mapGetters({
            form: 'myBarangayTemplate/editForm',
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
        selectConstituentType(event)
        {
            let value = event.target.value;

            if (value != 2)
            {
                this.form.options.with_res_cert_no = 0;
                this.form.options.with_left_thumbmark = 0;
                this.form.options.with_right_thumbmark = 0;
            }
            else
            {
                this.form.options.with_res_cert_no = 1;
                this.form.options.with_ctc_no = 1;
                this.form.options.with_ctc_issued = 1;
                this.form.options.with_left_thumbmark = 1;
                this.form.options.with_right_thumbmark = 1;
            }
        },

        hasError(name = null)
        {
            return this.$parent.hasError(name);
        },
    },
}
</script>