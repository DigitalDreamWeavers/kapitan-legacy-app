<template>
    <ap-offcanvas
        :isOpen.sync="$parent.$data.mainOffcanvas">
        <div class="ap-offcanvas-title ap-text-center">
            <h3 class="ap-text-bold">FILTER</h3>
        </div>
        <hr>
        <div class="ap-offcanvas-container ap-margin-top">
            <div>
                <ap-grid>
                    <div class="ap-width-expand">
                        <label class="ap-form-label ap-text-bold">
                            BARANGAY
                        </label>
                    </div>
                    <div class="ap-text-right">
                        <ap-button
                            :text="true"
                            :color="'danger'"
                            @click="reset('filter[brgyCode]', null)">
                            <i class="lni lni-times"></i>
                        </ap-button>
                    </div>
                </ap-grid>
                
                <div class="ap-margin-small-top">
                    <div v-if="!barangaysLoading">
                        <select class="ap-select"
                            v-model="query['filter[brgyCode]']">
                            <option :value="''">- select barangay -</option>

                            <option
                                v-for="(item, index) in barangays"
                                :key="index"
                                :value="item.slug.code">
                                BRGY {{item.barangay.name}} ({{item.city_name}})
                            </option>
                        </select>
                    </div>
                    <ap-placeholder
                        v-else
                        :size="'medium'" />
                    
                </div>
            </div>

            <div class="ap-margin-medium-top">
                <ap-button
                    class="ap-margin-small-top"
                    :color="'primary'"
                    :fullWidth="true"
                    @click="applyFilter()">
                    Apply Filter
                </ap-button>
                <ap-button
                    class="ap-margin-small-top"
                    :fullWidth="true"
                    @click="reset()">
                    Reset All
                </ap-button>
            </div>
        </div>
    </ap-offcanvas>
</template>

<script>
import { mapGetters } from 'vuex';

import Http from '@/services';

export default
{
    name: 'Offcanvas',

    data()
    {
        return {
            query:
            {
                'search': null,
                'filter[brgyCode]' : ''
            },

            barangays: [],
            barangaysLoading: false,
        };
    },

    created()
    {
        this.initializeQueries();

        this.loadBarangays();
    },

    computed:
    {
        ...mapGetters({
            accessUser: 'auth/accessUser'
        }),

        isBarangay()
        {
            return this.accessUser.account_type.id == 2
        }
    },

    methods:
    {
        async loadBarangays()
        {
            if (this.isBarangay) return false;

            this.barangaysLoading = true;

            const response = await Http.get('/document/barangay/profiles/filters');

            this.barangaysLoading = false;

            if (response.status == 200)
            {
                this.barangays = response.data.data;
            }
        },

        applySearch()
        {
            this.$router.replace({
                ...this.$router.currentRoute,
                query:
                {
                    search: this.query.search
                }
            });

            this.closeOffcanvas();
        },

        applyFilter()
        {
            this.$router.replace({
                ...this.$router.currentRoute,
                query: this.applyQueries()
            });

            this.closeOffcanvas();
        },

        applyQueries()
        {
            const queries = this.query;

            const forQueries = {};

            Object.keys(queries).forEach((key) =>
            {
                if (Object.prototype.hasOwnProperty.call(queries, key))
                {
                    const value = queries[key];

                    if (value || value === 0)
                    {
                        forQueries[key] = value;
                    }
                }
            });

            return forQueries;
        },

        initializeQueries()
        {
            const queries = this.$route.query;

            Object.keys(queries).forEach((key) =>
            {
                if (Object.prototype.hasOwnProperty.call(queries, key))
                {
                    const value = queries[key];

                    if (['filter[brgyId]'].includes(key)) return this.query[key] = parseInt(value);

                    this.query[key] = value;
                }
            });
        },

        reset(key=null, value=null)
		{
			if(!key)
			{
                this.query['search'] = null;
                this.query['filter[brgyCode]'] = '';
			}
			else
			{
				this.query[key] = value;
			}

			this.$router.replace({
                ...this.$router.currentRoute,
                query: this.applyQueries()
            });

            this.closeOffcanvas();
        },
        
        closeOffcanvas()
        {
            this.$parent.toggleOffcanvas('main', false);
        },
    },
};
</script>
