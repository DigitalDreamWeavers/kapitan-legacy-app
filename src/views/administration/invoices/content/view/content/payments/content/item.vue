<template>
    <li>
        <ap-grid>
            <div class="ap-width-expand">
                <ap-grid :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                        <h5 class="ap-margin-remove">
                            {{item.payment_mode.name}}
                        </h5>
                        <p>
                            <span v-if="item.bank_name">
                                {{item.bank_name}} ({{item.bank_reference_no}})
                            </span>
                            <span class="ap-text-italic" v-else>
                                No bank details
                            </span>
                        </p>
                    </div>
                    <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                        <small class="ap-text-bold">
                            Date of Payment
                        </small>

                        <h5 class="ap-margin-xsmall-top">
                            {{dateOfPayment}}
                        </h5>
                    </div>
                    <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                        <small class="ap-text-bold">
                            Amount
                        </small>

                        <h5 class="ap-margin-xsmall-top">
                            {{paymentAmount}}
                        </h5>
                    </div>
                </ap-grid>
            </div>
            <div class="ap-text-right">
                <ap-button
                    :size="'small'"
                    :color="'warning'"
                    :outline="true"
                    @click="openModal('update')">
                    EDIT
                </ap-button>
                <ap-button
                    :size="'small'"
                    :color="'danger'"
                    :outline="true"
                    @click="openModal('delete')">
                    DELETE
                </ap-button>
            </div>
        </ap-grid>

        <small v-if="item.remarks">
            {{item.remarks}}
        </small>
    </li>
</template>

<script>
import { mapActions } from 'vuex';

import { Text, Dater } from '@/utils';

export default
{
    props:
    {
        item: Object,
    },

    computed:
    {
        paymentAmount()
        {
            return Text.currency(this.item.amount);
        },

        dateOfPayment()
        {
            return Dater.format(this.item.payment_date);
        },
    },

    methods:
    {
        ...mapActions({
            select: 'adminInvoicePayment/select',
        }),

        openModal(name)
        {
            this.select(this.item);

            this.$parent.toggleModal(name, true);
        },
    },
};
</script>