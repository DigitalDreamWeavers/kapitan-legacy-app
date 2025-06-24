<template>
    <div class="ap-animate ap-animate-fade-in">

        <ap-input
            type="text"
            :required="true"
            :readonly="submitLoading"
            :label="'* File'"
            :placeholder="'ex. default'"
            v-model="form.view.index"
            :error="hasError('view.index') ? errors['view']['index'][0] : ''"/>

        <ap-grid>
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <ap-input
                    type="text"
                    :required="true"
                    :readonly="submitLoading"
                    :label="'* Header'"
                    :placeholder="'ex. default.header'"
                    v-model="form.view.header"
                    :error="hasError('view.default.header') ? errors['view']['header'][0] : ''"/>
            </div>
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <ap-input
                    type="text"
                    :required="true"
                    :readonly="submitLoading"
                    :label="'* Content'"
                    :placeholder="'ex. default.content'"
                    v-model="form.view.content"
                    :error="hasError('view.default.content') ? errors['view']['content'][0] : ''"/>
            </div>
            
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <ap-input
                    type="text"
                    :required="true"
                    :readonly="submitLoading"
                    :label="'* Footer'"
                    :placeholder="'ex. default.footer'"
                    v-model="form.view.footer"
                    :error="hasError('view.default.footer') ? errors['view']['footer'][0] : ''"/>
            </div>
        </ap-grid>
    </div>
</template>

<script>
import { mapGetters } from 'vuex';

import { Form } from '@/utils';

export default
{
    
    computed:
    {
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
        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },
    },
};
</script>
