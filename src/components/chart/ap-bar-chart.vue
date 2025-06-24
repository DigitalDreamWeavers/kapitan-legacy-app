<template>
    <div>
        <vue-apex-charts type="bar" height="350" :options="options" :series="series" />
    </div>

</template>
<script>
import VueApexCharts  from 'vue-apexcharts';

export default
{
    components:
    {
        VueApexCharts,
    },

    props:
    {
        // title:
        // {
        //     type: String,
        //     default: 'Bar Chart'
        // },
        // xLegends:
        // {
        //     type: Array,
        //     default: []
        // },
        // yLegends:
        // {
        //     type: Array,
        //     default: []
        // },

        // backgroundColor:
        // {
        //     type: String,
        //     default: '#228CDB'
        // },
        // borderWidth:
        // {
        //     type: Number,
        //     default: 1,
        // },

        // onClick:
        // {
        //     type: Function,
        //     default: null,
        // },

        options: {
        chart: {
          id: 'vuechart-example'
        },
        xaxis: {
          categories: [1991, 1992, 1993, 1994, 1995, 1996, 1997, 1998]
        }
      },
      series: [{
        name: 'series-1',
        data: [30, 40, 45, 50, 49, 60, 70, 91]
      }]
    },

    
};
</script>
