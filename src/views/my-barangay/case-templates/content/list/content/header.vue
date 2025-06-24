<template>
    <div class="ap-margin">
        <ap-grid
            :gutter="'small'">
            <div class="ap-width-expand">
                
            </div>
            <div v-if="!isLoading('index')">
                <router-link
                    v-permit:store="'my-barangay-case-templates'"
                    class="ap-button ap-button-primary ap-button-small ap-button-full-rounded ap-margin-xsmall-right"
                    to="/barangay/case-templates/create">
                    <i class="lni lni-plus ap-margin-xsmall-right"></i> Create
                </router-link>
                <ap-button
                    :color="'primary'"
                    :size="'small'"
                    :rounded="true"
                    :outline="true"
                    @click="openOffcanvas('main')">
                    <i class="lni lni-search ap-margin-xsmall-right"></i> Search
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
            items: 'myBarangayCaseTemplate/items',
            isLoading: 'myBarangayCaseTemplate/isLoading',
            page: 'myBarangayCaseTemplate/page',
        }),
    },

    methods:
    {
        openModal(name)
        {
            this.$parent.toggleModal(name, true);
        },

        openOffcanvas(name)
        {
            this.$parent.toggleOffcanvas(name, true);
        },
    },
};
</script>
