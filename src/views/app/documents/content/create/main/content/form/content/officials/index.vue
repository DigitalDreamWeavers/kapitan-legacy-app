<template>
    <div class="ap-margin-small-top">
        
        <div v-if="!officialsLoading">

            <ul class="ap-list ap-list-divider-bottom"
                v-if="form.officials.length">
                <item-component 
                    v-for="(item, index) in orderByItems"
                    :key="index"
                    :item="item"/>
            </ul>

            <ap-card-empty
                v-else
                :label="emptyLabel"/>
            
        </div>

        <div v-else>
            <placeholder-component />
        </div>
    </div>
</template>

<script>
import { mapGetters } from 'vuex';

import { Form } from '@/utils';

import ItemComponent from './content/item';
import PlaceholderComponent from './content/placeholder';

export default
{
    components:
    {
        ItemComponent,
        PlaceholderComponent,
    },

    computed:
    {
        ...mapGetters({
            isLoading: 'appClearance/isLoading',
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

        officialsLoading()
        {
            return this.$parent.$parent.$data.officialsLoading;
        },

        orderByItems()
        {
            return this.form.officials.sort((firstElement, secondElement) => {
                return firstElement.order_no - secondElement.order_no;
            });
        },

        emptyLabel()
        {
            return 'no barangay officials yet'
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
