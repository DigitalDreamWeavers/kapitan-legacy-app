<template>
    <div>
        <div class="ap-margin-top">

            <div class="ap-margin">
                <label class="ap-text-bold ap-form-label">
                    * Case Level
                </label>
                <select class="ap-select"
                    v-model="form.case_level">
                    <option :value="''" disabled>-- select level --</option>
                    <option :value="'MEDIATION'">MEDIATION</option>
                    <option :value="'CONCILIATION'">CONCILIATION</option>
                    <option :value="'CFA'">CFA</option>
                </select>
            </div>

            <ap-input
                type="text"
                :required="true"
                :readonly="isLoading('store')"
                :label="'* Name of Template'"
                :placeholder="'ex. NOTICE OF HEARING'"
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
import { mapGetters } from 'vuex';

export default 
{
    computed:
    {
        ...mapGetters({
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