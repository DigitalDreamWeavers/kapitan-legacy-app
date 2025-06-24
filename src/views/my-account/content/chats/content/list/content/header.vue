<template>
    <div class="ap-animate ap-animate-fade-in">

        <ap-grid :gutter="'small'"
            class="ap-flex-middle">
            <div class="ap-width-expand">
                <form @submit.prevent="submit()">
                    <div class="ap-search-form"
                        style="padding: 0; height: 40px;">
                        <div class="ap-inline ap-input-wrap">
                            <input class="ap-search-input" type="text" placeholder="Search chat" 
                            v-model="keyword"
                                style="font-size: 12px; padding-left: 0;">
                        </div>
                    </div>
                </form>
            </div>
            <div class="ap-text-right">
                <ap-button
                    :size="'small'"
                    :color="'primary'"
                    :outline="true"
                    :rounded="true"
                    @click="openModal('createChat')">
                    <i class="lni lni-plus"></i>
                    New
                </ap-button>
            </div>
        </ap-grid>
    </div>
</template>

<script>
import Http from '@/services';

export default
{
    name: 'Header',

    data()
    {
        return {
            keyword: ''
        };
    },

    methods:
    {
        submit()
        {
            this.$parent.onLoad(this.keyword);
        },

        openModal(name)
        {
            this.$parent.toggleModal(name, true);
        },
    },
};
</script>
