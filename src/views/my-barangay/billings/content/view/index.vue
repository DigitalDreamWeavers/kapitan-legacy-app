<template>
    <div class="ap-margin-auto ap-width-xxlarge ap-margin-top">
        <div class="card card-body ap-padding border-top border-primary border-0 border-4">

        </div>

        <!-- <download-modal v-if="hasBilling" /> -->

    </div>
</template>

<script>
import { mapActions, mapGetters } from 'vuex';

import DownloadModal from './components/modals/download';

export default
{
    name: 'ViewComponent',

    components:
    {
        DownloadModal
    },

    data()
    {
        return {
            downloadModal: false,
        };
    },

    created()
    {
        window.scrollTo(0,0);

        this.load();
    },

    computed:
    {
        ...mapGetters({
            billing: 'myBarangayBilling/selected',
            isLoading: 'myBarangayBilling/isLoading',
        }),

        hasBilling()
        {
            return Object.keys(this.billing).length > 0;
        },
    },
    
    methods:
    {
        ...mapActions({
            show: 'myBarangayBilling/show',
        }),

        async load()
        {
            await this.show(`/my-barangay/billing/${this.$route.params.code}`);
        },

        toggleModal(name, bool)
        {
            this[`${name}Modal`] = bool;
        },
    },
};
</script>
