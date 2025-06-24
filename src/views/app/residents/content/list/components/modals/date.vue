<template>
    <ap-modal
        :isOpen.sync="$parent.$data.dateModal"
        :isCenter="true">

        <ap-modal-body>
            <ap-modal-title>
                <i class="lni lni-funnel ap-margin-small-right"></i> Custom Date
            </ap-modal-title>

            <hr class="ap-margin-small-top">

            <div class="ap-margin-top">

                <form class="ap-form-stacked"
                    @submit.prevent="submit()">
                    <fieldset class="ap-fieldset">
                        <ap-input
                            type="date"
                            :required="true"
                            :label="'From'"
                            v-model="form.from" />

                        <ap-input
                            type="date"
                            :required="true"
                            :label="'To'"
                            v-model="form.to" />

                        <div class="ap-margin-small-top"
                            v-if="hasError('date')">
                            <small class="ap-text-bold ap-text-danger">
                                <i class="fa fa-exclamation-triangle"></i> {{errors.date[0]}}
                            </small>
                        </div>
                    </fieldset>

                    <div class="ap-margin ap-text-right">
                        <ap-button
                            type="button"
                            class="ap-margin-small-right"
                            :outline="true"
                            @click="closeModal()">
                            Cancel
                        </ap-button>
                        <ap-button
                            type="submit"
                            :color="'primary'">
                            Submit
                        </ap-button>
                    </div>
                </form>
            </div>
        </ap-modal-body>
    </ap-modal>
</template>

<script>
import { mapActions } from 'vuex';

import { Form, Toast, Dater } from '@/utils';

export default
{
    data()
    {
        return {
            errors: {},

            form:
            {
                from: '',
                to: '',
            },
        };
    },

    created()
    {
        this.initialize();
    },

    computed:
    {
        dateRange()
        {
            return this.$route.query['range[dateRegistered]'];
        },
    },

    methods:
    {
        ...mapActions({
            onSortRange: 'appCase/onSortRange',
        }),

        async submit()
        {
            this.errors = {};

            const fromDate = new Date(this.form.from);
            const toDate = new Date(this.form.to);

            if (fromDate.getTime() > toDate.getTime())
            {
                return this.errors.date = ['To date must be ahead of From date.'];
            }
            
            this.$router.replace({
                ...this.$router.currentRoute,
                query:
                {
                    ...this.$router.currentRoute.query,

                    'range[dateRegistered]': `${this.form.from},${this.form.to}`
                }
            });

            this.closeModal();
        },

        initialize()
        {
            const dateRange = this.$route.query['range[dateRegistered]'];

            if (dateRange)
            {
                let range = dateRange.split(',');

                this.form.from = range[0];
                this.form.to = range[1];
            }
            else
            {
                const dates = Dater.firstAndLastDateOfMonth();

                this.form.from = dates.firstDate;
                this.form.to = dates.lastDate;
            }
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },

        closeModal()
        {
            this.$parent.toggleModal('date', false);
        },
    },

    watch:
    {
        dateRange(newVal, oldVal)
        {
            if (newVal && newVal != oldVal)
            {
                this.initialize();
            }
        },
    },
};
</script>
