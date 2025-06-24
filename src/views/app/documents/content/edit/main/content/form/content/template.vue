<template>
    <div class="ap-margin-small-top">

        <ap-input
            :disabled="true"
            :value="template.name">

        </ap-input>
    </div>
</template>

<script>
import { mapGetters } from 'vuex';

import { Form } from '@/utils';

export default
{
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

        template()
        {
            return this.form.template;
        },
    },

    methods:
    {
        
        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },
    },
};
</script>
