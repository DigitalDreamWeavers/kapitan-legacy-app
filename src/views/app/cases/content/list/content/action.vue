<template>
    <div class="ap-animate ap-animate-fade-in">

        <div class="card card-body ap-padding">
            <form class="ap-form-stacked"
                @submit.prevent="applySearch()">
                <fieldset class="ap-fieldset">
                    
                    <div class="ap-search-form">
                        <div class="ap-inline ap-input-wrap">
                            <input class="ap-search-input" type="text" placeholder="What case are you looking for?" required v-model="query.search">
                        </div>
                        <div class="ap-inline ap-text-right">
                            <ap-button
                                type="submit"
                                :size="'large'"
                                :color="'primary'"
                                :text="true">
                                <i class="lni lni-search" style="font-size: 24px;"></i>
                            </ap-button>
                            
                        </div>
                    </div>
                    <div class="ap-text-right ap-margin-xsmall-top">
                        <small class="ap-text-italic">
                            Press ENTER to search
                        </small>
                    </div>

                </fieldset>
            </form>
        </div>

        <div class="ap-margin">

            <ap-grid :gutter="'small'"
                class="ap-flex-middle">
                <div class="ap-width-expand@m">
                    <div class="ap-margin-top"
                        v-if="!isLoading('index')">
                        <div class="ap-inline">
                            <ap-button
                                class="ap-margin-xsmall-right"
                                :color="'primary'"
                                :size="'small'"
                                :outline="activeFilter != 'all'"
                                @click="onSet('all')">
                                ALL
                            </ap-button>
                            <ap-button
                                class="ap-margin-xsmall-right"
                                :color="'primary'"
                                :size="'small'"
                                :outline="activeFilter != 'mediation'"
                                @click="onSet('mediation')">
                                MEDIATION
                            </ap-button>
                            <ap-button
                                class="ap-margin-xsmall-right"
                                :color="'primary'"
                                :size="'small'"
                                :outline="activeFilter != 'conciliation'"
                                @click="onSet('conciliation')">
                                CONCILIATION
                            </ap-button>
                            <ap-button
                                class="ap-margin-xsmall-right"
                                :color="'primary'"
                                :size="'small'"
                                :outline="activeFilter != 'cfa'"
                                @click="onSet('cfa')">
                                CFA
                            </ap-button>
                        </div>
                        <!-- <div class="ap-inline">
                            <ap-button
                                class="ap-margin-xsmall-right"
                                :color="'primary'"
                                :size="'small'"
                                :outline="activeRange != 'today'"
                                @click="onSort('today')">
                                Today
                            </ap-button>
                            <ap-button
                                class="ap-margin-xsmall-right"
                                :color="'primary'"
                                :size="'small'"
                                :outline="activeRange != 'week'"
                                @click="onSort('week')">
                                This Week
                            </ap-button>
                            <ap-button
                                class="ap-margin-xsmall-right"
                                :color="'primary'"
                                :size="'small'"
                                :outline="activeRange != 'month'"
                                @click="onSort('month')">
                                This Month
                            </ap-button>
                            <ap-button
                                class="ap-margin-xsmall-right"
                                :color="'primary'"
                                :size="'small'"
                                :outline="activeRange != 'year'"
                                @click="onSort('year')">
                                This Year
                            </ap-button>
                            <ap-button
                                data-tooltip="Custom Date"
                                :color="'primary'"
                                :size="'small'"
                                :outline="activeRange != 'custom'"
                                @click="openModal('sortDate')">
                                <i class="bx bx-calendar"></i>
                            </ap-button>
                        </div> -->
                    </div>

                    <ap-querycrumbs
                        :queries="queries"
                        :onClick="reset" />
                </div>
                <div class="ap-text-right@m"
                    v-if="!isLoading('index')">
                    <ap-button
                        v-permit:index="'app-cases'"
                        :color="'success'"
                        :size="'small'"
                        :outline="true"
                        @click="openModal('consolidatedReport')">
                        <i class="lni lni-download ap-margin-xsmall-right"></i> Report
                    </ap-button>
                    <span class="ap-margin-xsmall-right ap-margin-xsmall-left">
                        |
                    </span>
                    <router-link
                        v-permit:store="'app-cases'"
                        class="ap-button ap-button-primary ap-button-small ap-button-full-rounded ap-margin-xsmall-right"
                        :to="createLink">
                        <i class="lni lni-plus ap-margin-xsmall-right"></i> Create
                    </router-link>
                    <ap-button
                        v-if="!isBarangay"
                        :color="'primary'"
                        :size="'small'"
                        :rounded="true"
                        :outline="true"
                        @click="openOffcanvas('main')">
                        <i class="lni lni-funnel ap-margin-xsmall-right"></i> Filters
                    </ap-button>
                </div>
            </ap-grid>
            
        </div>

    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import { Dater } from '@/utils';

export default
{
    data()
    {
        return {
            query:
            {
                'search': null,
            },

            queries:
            {
                'search': 
                {
                    name: '',
                    type: 'search',
                    icon: 'lni-search',
                    query: 'search',
                    options: ''
                },
            },
        };
    },

    created()
    {
        this.initializeQueries();
    },

    destroyed()
    {
        this.onSortRange('today');
    },

    computed:
    {
        ...mapGetters({
            accessUser: 'auth/accessUser',
            isLoading: 'appCase/isLoading',
            activeRange: 'appCase/activeRange',
            activeFilter: 'appCase/activeFilter',
        }),

        isBarangay()
        {
            return this.accessUser.account_type.id == 2;
        },

        createLink()
        {
            let uri = '/cases/create';

            if (this.isBarangay)
                uri += `?barangay=${this.accessUser.barangay_profile.slug.code}`;

            return uri;
        },
    },

    methods:
    {
        ...mapActions({
            onSortRange: 'appCase/onSortRange',
            onSetFilter: 'appCase/onSetFilter'
        }),

        async onSet(filter)
        {
            if (filter == 'mediation')
            {
                this.$router.replace({
                    ...this.$router.currentRoute,
                    query:
                    {
                        'filter[caseLevel]': 'MEDIATION'
                    }
                });

                this.onSetFilter('mediation');
            }
            else if (filter == 'conciliation')
            {
                this.$router.replace({
                    ...this.$router.currentRoute,
                    query:
                    {
                        'filter[caseLevel]': 'CONCILIATION'
                    }
                });

                this.onSetFilter('conciliation');
            }
            else if (filter == 'cfa')
            {
                this.$router.replace({
                    ...this.$router.currentRoute,
                    query:
                    {
                        'filter[caseLevel]': 'CFA'
                    }
                });

                this.onSetFilter('cfa');
            }
            else
            {
                const query = Object.assign({}, this.$route.query);
                delete query['filter[caseLevel]'];

                this.$router.replace({
                    ...this.$router.currentRoute,
                    query:
                    {
                        ...query
                    }
                });

                this.onSetFilter('all');
            }
        },

        async onSort(type)
        {
            if (type == 'today')
            {
                this.$router.replace({
                    ...this.$router.currentRoute,
                    query:
                    {
                        'range[caseFiled]': `${Dater.rawToday()},${Dater.rawToday()}`
                    }
                });

                this.onSortRange('today');
            }
            else if (type == 'week')
            {
                let dates = Dater.firstAndLastDateOfWeek();

                this.$router.replace({
                    ...this.$router.currentRoute,
                    query:
                    {
                        'range[caseFiled]': `${dates.firstDate},${dates.lastDate}`
                    }
                });

                this.onSortRange('week');
            }
            else if (type == 'month')
            {
                let dates = Dater.firstAndLastDateOfMonth();

                this.$router.replace({
                    ...this.$router.currentRoute,
                    query:
                    {
                        'range[caseFiled]': `${dates.firstDate},${dates.lastDate}`
                    }
                });

                this.onSortRange('month');
            }
            else if (type == 'year')
            {
                let date = new Date();

                let year = date.getFullYear();

                this.$router.replace({
                    ...this.$router.currentRoute,
                    query:
                    {
                        'range[caseFiled]': `${year + '-01-01'},${year + '-12-31'}`
                    }
                });

                this.onSortRange('year');
            }
            else
            {
                const query = Object.assign({}, this.$route.query);
                delete query['range[caseFiled]'];

                this.$router.replace({
                    ...this.$router.currentRoute,
                    query:
                    {
                        ...query
                    }
                });

                this.onSortRange('all');
            }
        },

        applySearch()
        {
            this.$router.replace({
                ...this.$router.currentRoute,
                query:
                {
                    search: this.query.search,
                }
            });
        },

        applyFilter()
        {
            this.$router.replace({
                ...this.$router.currentRoute,
                query: this.applyQueries()
            });
        },

        initializeQueries()
        {
            const queries = this.$route.query;

            Object.keys(queries).forEach((key) =>
            {
                if (Object.prototype.hasOwnProperty.call(queries, key))
                {
                    const value = queries[key];

                    if (['filter[constituentTypeId]'].includes(key)) return this.query[key] = parseInt(value);

                    this.query[key] = value;
                }
            });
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

        reset(name)
        {
            const query = Object.assign({}, this.$route.query);
            delete query[name];

            this.$router.replace({ query });
        },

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
