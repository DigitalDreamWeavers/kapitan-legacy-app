<template>
    <ap-offcanvas
        :isOpen.sync="$parent.$data.mainOffcanvas">
        <div class="ap-offcanvas-title ap-text-center">
            <h3>Search and Filter</h3>
        </div>
        <hr>
        <div class="ap-offcanvas-container ap-margin-top">
            <div class="ap-margin-top">
                <form class="ap-form-stacked" @submit.prevent="applySearch()">
                    <label class="ap-margin-remove ap-text-bold">
                        Search
                    </label>
                    <ap-input
                        class="ap-margin-remove"
                        :placeholder="'type any keyword here'"
                        v-model="query.search">
                    </ap-input>
                </form>
            </div>

            <div class="ap-margin-medium-top">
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
                <ap-grid>
                    <div class="ap-width-expand">
                        <label class="ap-form-label ap-text-bold">
                            CASE LEVEL
                        </label>
                    </div>
                    <div class="ap-text-right">
                        <ap-button
                            :text="true"
                            :color="'danger'"
                            @click="reset('filter[caseLevel]', null)">
                            <i class="lni lni-times"></i>
                        </ap-button>
                    </div>
                </ap-grid>
                
                <div class="ap-margin-small-top ap-margin-right">
                    <label for="filter-mediation">
                        <input class="ap-checkbox" id="filter-mediation" type="radio"
                            :value="'MEDIATION'"
                            v-model="query['filter[caseLevel]']">
                        <span class="ap-margin-small-left">
                            MEDIATION
                        </span>
                    </label>
                </div>
                <div class="ap-margin-small-top ap-margin-right">
                    <label for="filter-conciliation">
                        <input class="ap-checkbox" id="filter-conciliation" type="radio"
                            :value="'CONCILIATION'"
                            v-model="query['filter[caseLevel]']">
                        <span class="ap-margin-small-left">
                            CONCILIATION
                        </span>
                    </label>
                </div>
                <div class="ap-margin-small-top ap-margin-right">
                    <label for="filter-cfa">
                        <input class="ap-checkbox" id="filter-cfa" type="radio"
                            :value="'CFA'"
                            v-model="query['filter[caseLevel]']">
                        <span class="ap-margin-small-left">
                            CFA
                        </span>
                    </label>
                </div>
            </div>

            <hr>

            <div>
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
                'filter[caseLevel]' : null,
                'filter[brgyCode]' : ''
            },
        };
    },

    created()
    {
        this.initializeQueries();

        this.loadBarangays();
    },

    methods:
    {
        async loadBarangays()
        {
            this.barangaysLoading = true;

            const response = await Http.get('/administration/case-template/barangays/filters');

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

                    // if (['filter[caseLevel]'].includes(key)) return this.query[key] = parseInt(value);

                    this.query[key] = value;
                }
            });
        },

        reset(key=null, value=null)
		{
			if(!key)
			{
                this.query['search'] = null;
                this.query['filter[caseLevel]'] = null;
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
