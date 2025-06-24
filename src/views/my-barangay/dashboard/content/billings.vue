<template>
    <div class="ap-animate ap-animate-fade-in">
        <div class="card card-body ap-text-center"
            v-if="!isLoading('show') && !loading && count">

            <h4 class="ap-text-danger">
                <i class="lni lni-alarm ap-margin-small-right"></i> BILLING REMINDER
            </h4>

            <div class="ap-margin-top">
                <p>
                    You have <span class="ap-text-bold">{{count}}</span> pending billing {{count > 1 ? 'statements':'statement'}}.
                </p>

                <router-link
                    :to="`/barangay/billings?filter[brgyCode]=${profile.slug.code}&filter[status]=1`">
                    View {{count > 1 ? 'Billings':'Billing'}}
                </router-link>
            </div>
        </div>
        
    </div>
</template>

<script>
import { mapGetters } from 'vuex';

import Http from '@/services';

export default
{
    data()
    {
        return {
            loading: false,
            count: 0,
        };
    },

    created()
    {
        this.load();
    },

    computed:
    {
        ...mapGetters({
            profile: 'myBarangay/selected',
            isLoading: 'myBarangay/isLoading',
        }),
    },

    methods:
    {
        async load()
        {
            this.loading = true;

            const response = await Http.get(`/my-barangay/billings/unpaid`);

            this.loading = false;

            if (response.status == 200)
            {
                this.count = response.data;
            }
        }
    },
};
</script>
