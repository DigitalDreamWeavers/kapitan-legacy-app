<template>
    <div class="ap-margin-medium-top">
        <div class="ap-margin">
            <label for="" class="ap-form-label ap-text-bold">
                Default Case Template
            </label>
            <select class="ap-select"
                v-if="!isLoading('caseTypes')"
                @change="selectCaseType"
                v-model="selectedCaseTypeCode">
                <option :value="''" disabled>-- select template --</option>
                <option
                    v-for="(item, index) in caseTypes"
                    :key="index"
                    :value="item.slug.code">
                    {{item.name}} ({{item.case_level}})
                </option>
            </select>
            <ap-placeholder
                v-else
                :size="'medium'"/>

            <small class="ap-text-italic ap-margin-top">
                Note: You may select a default template here or create a new template by filling-out the form below.
            </small>
        </div>
        
        <div class="ap-margin-medium-top">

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
import { mapGetters, mapActions } from 'vuex';

export default 
{
    data()
    {
        return {
            selectedCaseTypeCode: '',
        };
    },

    created()
    {
        this.loadCaseTypes();
    },

    computed:
    {
        ...mapGetters({
            caseTypes: 'adminCaseTemplate/caseTypes',
            isLoading: 'adminCaseTemplate/isLoading',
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
        ...mapActions({
            loadPrerequisite: 'adminCaseTemplate/loadPrerequisite'
        }),

        async loadCaseTypes()
        {
            this.loadPrerequisite({
                url: '/administration/case-template/case-types',
                action: 'caseTypes'
            });
        },

        selectCaseType(event)
        {
            this.errors = {};

            let code = event.target.value;

            let template = this.caseTypes.find(row => row.slug.code == code);

            this.form.case_level = template.case_level;
            this.form.name = template.name;
            this.form.description = template.description;
            this.form.view = template.view;
            this.form.content = template.content;
            this.form.options = template.options;
            this.form.inputs = template.inputs;
            this.form.tables = template.tables;
        },

        hasError(name = null)
        {
            return this.$parent.hasError(name);
        },
    },
}
</script>