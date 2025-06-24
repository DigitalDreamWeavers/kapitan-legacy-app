<template>
    <div class="ap-margin-medium-top">
        <p class="ap-text-bold ap-text-primary">
            BARANGAY OFFICIALS
        </p>

        <hr>

        <ul class="ap-list ap-list-divider-bottom">

            <item-component
                v-for="(item, index) in form.officials"
                :key="index"
                :form="item" />

        </ul>

        <div class="ap-margin-small-top ap-text-center">
            <ap-button
                type="button"
                :color="'primary'"
                :size="'small'"
                :outline="true"
                :rounded="true"
                @click="addOfficial()">
                <i class="lni lni-plus ap-margin-xsmall-right"></i>
                NEW OFFICIAL
            </ap-button>
        </div>
    </div>
</template>

<script>
import { mapActions, mapGetters } from 'vuex';

import ItemComponent from './content/item';

export default
{
    components:
    {
        ItemComponent
    },

    data()
    {
        return {
            selectedIndex: 0,
        };
    },

    created()
    {
        this.initialize();
    },

    computed:
    {
        ...mapGetters({
            isLoading: 'adminBarangay/isLoading',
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
        validateOfficials()
        {
            this.form.officials.forEach((row, index) => {
                if (!row.position_id) this.errors[`officials.${index}.position_id`] = ['Please fill out this required field.'];

                if (!row.name) this.errors[`officials.${index}.name`] = ['Please fill out this required field.'];

                if (!row.prefix) this.errors[`officials.${index}.prefix`] = ['Please fill out this required field.'];
                
                if (row.committees.length < 1) this.errors[`officials.${index}.committees`] = ['Please fill out this required field.'];
            });

            return Object.keys(this.errors).length > 0;
        },

        selectIndex(index)
        {
            this.selectedIndex = index;
        },

        removeIndex(index)
        {
            this.form.officials.splice(index, 1);

            this.selectIndex(this.form.officials.length-1);
        },

        async addOfficial()
        {
            this.errors = {};

            const response = await this.validateOfficials();

            if (!response)
            {
                let newOfficial = {
                    position_id: '',
                    name: '',
                    prefix: '',
                    committees: [],
                    show_certificate: 1,
                    show_certificate_photo: 0,
                    show_certificate_position: 1,
                    show_certificate_committees: 1,
                    registered_domain: '',
                };

                this.form.officials.push(Object.assign({}, newOfficial));

                this.selectIndex(this.form.officials.length-1);
            }
        },

        initialize()
        {
            const newOfficial = {
                position_id: '',
                name: '',
                prefix: '',
                committees: [],
                show_certificate: 1,
                show_certificate_photo: 0,
                show_certificate_position: 1,
                show_certificate_committees: 1,
                registered_domain: '',
            };

            this.form.officials.push(newOfficial);
        },

        hasError(name = null)
        {
            return this.$parent.hasError(name);
        },
    },
}
</script>