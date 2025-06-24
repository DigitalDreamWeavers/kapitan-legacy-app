<template>
    <div class="ap-margin">
        <ap-grid
            :gutter="'small'">
            <div class="ap-width-expand">

            </div>
            <div v-if="!isLoading('index')">
                <ap-button
                    v-permit:update="'my-barangay-puroks'"
                    v-if="items.length > 1"
                    :color="'primary'"
                    :size="'small'"
                    :rounded="true"
                    :outline="true"
                    @click="openModal('arrange')">
                    ARRANGE PUROKS/SITIOS
                </ap-button>

                <ap-button
                    v-permit:store="'my-barangay-officials'"
                    :color="'primary'"
                    :size="'small'"
                    :rounded="true"
                    :outline="true"
                    @click="openModal('create')">
                    <i class="lni lni-plus ap-margin-xsmall-right"></i> NEW PUROK/SITIO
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
            items: 'myBarangayPurok/items',
            isLoading: 'myBarangayPurok/isLoading',
            page: 'myBarangayPurok/page',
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
