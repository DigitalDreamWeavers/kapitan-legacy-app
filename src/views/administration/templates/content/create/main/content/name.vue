<template>
    <div class="ap-margin-medium-top">
        <div class="ap-margin">
            <label for="" class="ap-form-label ap-text-bold">
                Default Template
            </label>
            <select class="ap-select"
                v-if="!isLoading('documentTypes')"
                @change="selectDocument"
                v-model="selectedDocumentCode">
                <option :value="''" disabled>-- select template --</option>
                <option
                    v-for="(item, index) in documentTypes"
                    :key="index"
                    :value="item.slug.code">
                    {{item.name}} ({{item.constituent_type.name}})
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
                    * Constituent Related
                </label>
                <select class="ap-select"
                    @change="selectConstituentType"
                    v-model="form.constituent_type_id">
                    <option :value="''" disabled>-- select type --</option>
                    <option :value="1">NOT CONSTITUENT</option>
                    <option :value="2">RESIDENT</option>
                    <option :value="3">ESTABLISHMENT</option>
                    <option :value="4">LOT/BUILDING</option>
                </select>
            </div>

            <ap-input
                type="text"
                :required="true"
                :readonly="isLoading('store')"
                :label="'* Name of Template'"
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
    data()
    {
        return {
            selectedDocumentCode: '',
        };
    },

    created()
    {
        this.loadDocumentTypes();
    },

    computed:
    {
        ...mapGetters({
            documentTypes: 'adminTemplate/documentTypes',
            isLoading: 'adminTemplate/isLoading',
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
            loadPrerequisite: 'adminTemplate/loadPrerequisite'
        }),

        async loadDocumentTypes()
        {
            this.loadPrerequisite({
                url: '/administration/template/document-types',
                action: 'documentTypes'
            });
        },

        selectDocument(event)
        {
            this.errors = {};

            let code = event.target.value;

            let document = this.documentTypes.find(row => row.slug.code == code);

            this.form.constituent_type_id = document.constituent_type.id;
            this.form.name = document.name;
            this.form.description = document.description;
            this.form.view = document.view;
            this.form.sidebar = document.sidebar;
            this.form.options = document.options;
            this.form.content = document.content;
            this.form.inputs = document.inputs;
            this.form.tables = document.tables;

            if (!this.form.view.sidebar_background_color)
                this.form.view.sidebar_background_color = '#FFFFFF';
        },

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