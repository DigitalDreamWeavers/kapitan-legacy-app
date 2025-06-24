<template>
    <div class="ap-margin-small-top">
        <label class="ap-form-label ap-text-bold">
            * Type of Constituent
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

        <small class="ap-text-bold ap-text-danger"
            v-if="hasError('constituent_type_id')">
            <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
            {{errors.constituent_type_id[0]}}
        </small>
    </div>
</template>

<script>
import { mapGetters } from 'vuex';

import Http from '@/services';

import { Form, Dater } from '@/utils';

export default
{
    computed:
    {
        ...mapGetters({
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

        form()
        {
            return this.$parent.$parent.$data.form;
        },
    },

    methods:
    {
        selectConstituentType(event)
        {
            let value = event.target.value;

            this.form.constituentCode = '';
            this.$parent.$parent.$data.constituent = {};

            this.form.templateCode = '';
            this.$parent.$parent.$data.template = {};

            this.form.view = {
                index: 'default',
                header: 'default.header',
                sidebar: 'default.sidebar',
                content: 'default.content',
                footer: 'default.footer',
            };

            this.form.content = {};
            this.form.options = {};
            this.form.inputs = [];
            this.form.tables = [];
            this.form.approvals = {};
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },
    },
};
</script>
