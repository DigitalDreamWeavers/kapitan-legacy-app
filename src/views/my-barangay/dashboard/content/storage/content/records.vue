<template>
    <div class="card card-body ap-padding-small">

        <div class="ap-text-center">
            <p class="ap-text-bold ap-margin-remove">
                Records Usage
            </p>
            <p class="ap-margin-remove">
                {{usage}} GB / 1GB
            </p>
        </div>

        <vue-apex-charts type="donut" height="350" :options="chartOptions" :series="series" />
    </div>
</template>

<script>

import VueApexCharts from 'vue-apexcharts';

export default
{
    components:
    {
        VueApexCharts,
    },

    props:
    {
        count: Object,
    },

    created()
    {
        this.initialize();
    },

    data()
    {
        return {
            series: [],

            chartOptions:
            {
                
                labels: ['Usage', 'Free'],
                chart: 
                {
                    type: 'donut',
                    width: 50,
                    
                },
                dataLabels:
                {
                    enabled: true,
                },
                
                responsive:
                [
                    {
                        breakpoint: 480,
                        options:
                        {
                            chart:
                            {
                                width: 200
                            },
                            legend:
                            {
                                show: false,
                            }
                        }
                    }
                ]
            },
        };
    },

    computed:
    {
        isLoading()
        {
            return this.$parent.$data.isLoading;
        },

        usage()
        {
            return this.count.gbSize > 0
                ? this.count.gbSize.toFixed(5)
                : 0;
        },
    },

    methods:
    {
        initialize()
        {
            this.series = [
                this.count.usage,
                this.count.free
            ];
        }
    }
};
</script>
