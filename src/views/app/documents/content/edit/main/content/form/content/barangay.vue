<template>
    <div class="ap-animate ap-animate-fade-in">

        <div class="ap-margin-small-top">

            <div class="ap-margin-small-top">
                <div class="ap-margin-xsmall-top">
                    <div class="ap-card ap-card-body ap-card-default ap-padding ap-text-center">
                        <ap-avatar
                            :shape="'circle'"
                            :src="barangay.city_logo"
                            :label="'C'"
                            :size="'large'" />

                        <ap-avatar
                            :shape="'circle'"
                            :src="barangay.barangay_logo"
                            :label="'B'"
                            :size="'large'" />

                        <div class="ap-margin-top">
                            <h4 class="ap-margin-remove">
                                BRGY {{barangay.barangay.name}}
                            </h4>

                            <p class="ap-margin-remove">
                                {{barangay.city.name}}, {{barangay.province.name}}
                            </p>
                        </div>
                    </div>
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
            accessUser: 'auth/accessUser',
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

        isBarangay()
        {
            return this.accessUser.account_type.id == 2;
        },

        barangay()
        {
            return this.form.barangay;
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
