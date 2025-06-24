<template>
    <div class="ap-animate ap-animate-fade-in">

        <div class="card card-body ap-padding">
            <form class="ap-form-stacked"
                @submit.prevent="applySearch()">
                <fieldset class="ap-fieldset">
                    
                    <div class="ap-search-form">
                        <div class="ap-inline ap-input-wrap">
                            <input class="ap-search-input" type="text" placeholder="What establishment are you looking for?" required v-model="query.search">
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
                    <ap-button
                        data-tooltip="Custom Date"
                        :color="'primary'"
                        :size="'small'"
                        :outline="true"
                        @click="openModal('date')">
                        <i class="bx bx-calendar"></i> DATE REGISTRATION
                    </ap-button>
                    
                </div>
                <div class="ap-text-right@m">
                    <router-link
                        v-permit:store="'app-establishments'"
                        class="ap-button ap-button-primary ap-button-small ap-button-full-rounded ap-margin-xsmall-right"
                        to="/establishments/create">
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

            <ap-querycrumbs
                :queries="queries"
                :onClick="reset" />
            
        </div>

    </div>
</template>

<script>
import { mapGetters } from 'vuex';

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

    computed:
    {
        ...mapGetters({
            isLoading: 'appEstablishment/isLoading',
            accessUser: 'auth/accessUser'
        }),

        isBarangay()
        {
            return this.accessUser.account_type.id == 2
        },

        dateRange()
        {
            return this.$route.query['range[dateRegistered]'];
        },
    },

    methods:
    {
        applySearch()
        {
            this.$router.replace({
                ...this.$router.currentRoute,
                query:
                {
                    search: this.query.search
                }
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

                    // if (['filter[status]', 'filter[viewed]'].includes(key)) return this.query[key] = parseInt(value);

                    this.query[key] = value;
                }
            });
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
