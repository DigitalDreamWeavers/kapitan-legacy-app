<template>
    <div class="ap-animate ap-animate-fade-in">
        <div class="ap-text-center">
            <h5 class="ap-margin-remove"
                v-if="!brgyCaseLoading">
                {{brgyCase.case_no}}
            </h5>
            <ap-placeholder
                v-else
                :size="'medium'" />

            <p class="ap-text-italic ap-margin-remove-top"
                v-if="!brgyCaseLoading">
                {{brgyCase.case_title}}
            </p>
            <ap-placeholder
                v-else
                :size="'small'" />

            <p class="ap-text-bold"
                v-if="!brgyCaseLoading">
                (<span class="ap-text-italic">{{brgyCase.case_level}}</span>) {{brgyCase.case_type}}
            </p>
            <ap-placeholder
                v-else
                :size="'small'" />
        </div>

        <hr>
        
        <div class="ap-margin-top ap-text-center"
            v-if="!templateLoading">
            <h5 class="ap-margin-remove">
                {{template.name}}
            </h5>

            <div class="ap-margin-small-top">
                <label >Fill-out the form appropriately.</label>
            </div>
        </div>
        <ap-placeholder
            v-else
            :size="'medium'" />
    </div>
</template>

<script>

export default
{
    computed:
    {
        brgyCase()
        {
            return this.$parent.$data.brgyCase;
        },

        brgyCaseLoading()
        {
            return this.$parent.$data.brgyCaseLoading;
        },

        template()
        {
            return this.$parent.$data.template;
        },

        templateLoading()
        {
            return this.$parent.$data.templateLoading;
        },
    },
};
</script>
