<template>
    <div class="ap-animate ap-animate-fade-in">

        <div class="ap-margin-top">

            <div class="ap-card ap-card-body ap-card-default ap-padding ap-text-center">
                <ap-avatar
                    :shape="'default'"
                    :outline="true"
                    :src="constituent.owner_photo"
                    :label="`${constituent.owner_name[0]}`"
                    :size="'large'" />

                <h4 class="ap-margin-remove">
                    {{constituent.classification.name}}
                </h4>

                <p class="ap-margin-remove">
                    {{constituent.owner_name.toUpperCase()}}
                </p>

                <div class="ap-margin-small-top">
                    <span class="badge bg-primary ap-margin-xsmall-right"
                        style="font-size: 12px;">
                        {{constituent.barangay.name}}
                    </span>
                </div>

                <div class="ap-margin-xsmall-top">
                    <span class="badge bg-secondary">
                        {{constituent.city.name}}, {{constituent.province.name}}
                    </span>
                </div>
            </div>
            
        </div>

    </div>
</template>

<script>
import { mapGetters } from 'vuex';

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

        constituent()
        {
            return this.form.constituent;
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
