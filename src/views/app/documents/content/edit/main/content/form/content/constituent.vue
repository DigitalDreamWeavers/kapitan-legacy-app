<template>
    <div class="ap-margin-small-top">
        <label class="ap-form-label ap-text-bold">
            * Type of Constituent
        </label>
        <select class="ap-select"
            disabled
            v-model="form.constituent_type_id">
            <option :value="''" disabled>-- select type --</option>
            <option :value="1">NOT CONSTITUENT</option>
            <option :value="2">RESIDENT</option>
            <option :value="3">ESTABLISHMENT</option>
            <option :value="4">LOT/BUILDING</option>
        </select>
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
