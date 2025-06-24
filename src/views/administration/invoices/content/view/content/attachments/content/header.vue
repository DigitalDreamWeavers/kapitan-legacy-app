<template>
    <div class="ap-margin">
        <ap-grid
            :gutter="'small'">
            <div class="ap-width-expand">
                <h5 class="ap-text-bold ap-text-primary">
                    ATTACHMENTS
                </h5>
            </div>
            <div class="ap-text-right"
                v-if="!isLoading('index')">
                <ap-button
                    :size="'small'"
                    :color="'primary'"
                    :outline="true"
                    @click="openModal('create')">
                    CREATE
                </ap-button>
            </div>
        </ap-grid>
    </div>
</template>

<script>
import { mapGetters } from 'vuex';

export default
{
    name: 'Header',

    computed:
    {
        ...mapGetters({
            items: 'adminInvoiceAttachment/items',
            isLoading: 'adminInvoiceAttachment/isLoading',
            page: 'adminInvoiceAttachment/page',
        }),
    },

    methods:
    {
        openModal(name)
        {
            this.$parent.toggleModal(name, true);
        },
    },
};
</script>
