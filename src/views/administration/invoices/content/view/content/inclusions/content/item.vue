<template>
    <li>
        <ap-grid>
            <div class="ap-width-expand">
                <ap-grid :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                        <h5 class="ap-margin-remove">
                            {{item.name}} ({{item.quantity}})
                        </h5>
                        <p class="ap-margin-xsmall-top">
                            <span v-if="item.description">
                                {{item.description}}
                            </span>
                            <span v-else
                                class="ap-text-italic">
                                No description
                            </span>
                        </p>
                    </div>
                    <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                        <small class="ap-text-bold">
                            DATE
                        </small>

                        <p class="ap-margin-xsmall-top">
                            {{startDate}} ~ {{endDate}}
                        </p>
                    </div>
                    <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l ap-text-right">
                        <small class="ap-text-bold">
                            SERVICE AMOUNT
                        </small>

                        <h5 class="ap-margin-xsmall-top">
                            {{serviceAmount}}
                        </h5>

                        <p class="ap-margin-remove">
                            PRICE / QTY: {{unitPrice}}
                        </p>
                    </div>
                </ap-grid>

                <div class="ap-margin-small-top"
                    v-if="item.remarks">
                    <small>
                        REMARKS: {{item.remarks}}
                    </small>
                </div>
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
        serviceAmount()
        {
            let amount = parseFloat(this.item.amount);
            let less = parseFloat(this.item.discount) + parseFloat(this.item.tax);

            return Text.currency(amount - less);
        },

        unitPrice()
        {
            return Text.currency(this.item.unit_price);
        },

        startDate()
        {
            return Dater.format(this.item.start_date);
        },

        endDate()
        {
            return Dater.format(this.item.end_date);
        },
    },

    methods:
    {
        ...mapActions({
            select: 'adminInvoiceInclusion/select',
        }),

        openModal(name)
        {
            this.select(this.item);

            this.$parent.toggleModal(name, true);
        },
    },
};
</script>