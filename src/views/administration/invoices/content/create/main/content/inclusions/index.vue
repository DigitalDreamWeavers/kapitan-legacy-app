<template>
    <div class="ap-margin-top">
        <div class="ap-text-center">
            <p class="ap-text-bold ap-text-underline ap-text-center">
                SERVICE INCLUSIONS
            </p>
        </div>

        <div class="ap-margin-top"
            v-if="hasBarangay">
            <ul class="ap-list"
                v-if="form.inclusions.length">
                
                <item-component
                    v-for="(item, index) in form.inclusions"
                    :key="index"
                    :form="item" />

            </ul>

            <small class="ap-text-bold ap-text-danger"
                v-if="hasError('inclusions')">
                {{errors.inclusions[0]}}
            </small>

            <div class="ap-margin-top ap-text-center">
                <ap-button
                    type="button"
                    :color="'primary'"
                    :size="'small'"
                    :outline="true"
                    :rounded="true"
                    @click="$parent.addInclusion()">
                    ADD SERVICE INCLUSION
                </ap-button>
            </div>
        </div>

        <div class="ap-text-center ap-margin-top"
            v-else>
            <p class="ap-text-italic">
                No selected barangay yet
            </p>
        </div>
    </div>
</template>

<script>
import { mapGetters } from 'vuex';

import ItemComponent from './content/item';

export default
{
    components:
    {
        ItemComponent,
    },

    computed:
    {
        ...mapGetters({
            isLoading: 'adminInvoice/isLoading',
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

        barangay()
        {
            return this.$parent.$data.barangay;
        },

        hasBarangay()
        {
            return Object.keys(this.barangay).length > 0;
        }
    },

    methods:
    {
        hasError(name = null)
        {
            return this.$parent.hasError(name);
        },
    },
};
</script>