<template>
    <div>
        <div class="ap-margin-top">

            <div class="ap-margin">
                <label class="ap-text-bold ap-form-label">
                    * Constituent Related
                </label>
                <select class="ap-select"
                    v-model="form.constituent_type_id">
                    <option :value="''" disabled>-- select type --</option>
                    <option :value="1">FREE DOCUMENT</option>
                    <option :value="2">RESIDENT</option>
                    <option :value="3">ESTABLISHMENT</option>
                    <option :value="4">LOT/BUILDING</option>
                </select>
            </div>

            <ap-input
                type="text"
                :required="true"
                :readonly="isLoading('store')"
                :label="'* Name of Document'"
                :placeholder="'ex. CLEARANCE'"
                v-model="form.name"
                :error="hasError('name') ? errors['name'][0] : ''"/>

            <ap-input
                type="text"
                :readonly="isLoading('store')"
                :label="'Description'"
                :placeholder="'any description'"
                v-model="form.description"
                :error="hasError('description') ? errors['description'][0] : ''"/>

        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

export default 
{
    computed:
    {
        ...mapGetters({
            isLoading: 'adminDocumentType/isLoading',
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
    },

    methods:
    {
        hasError(name = null)
        {
            return this.$parent.hasError(name);
        },
    },
}
</script>