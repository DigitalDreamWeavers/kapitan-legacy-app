<template>
    <div>
        <div v-if="!documentsLoading">
            <ap-grid :gutter="'small'">
                <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l"
                    v-for="(item, index) in displayData"
                    :key="index">
                    <div class="card radius-10">
                        <div class="card-body">
                            <ap-grid>
                                <div class="ap-width-expand">
                                    <small>
                                        {{item.name.toUpperCase()}}
                                    </small>
                                    <h4 class="ap-margin-remove">
                                        {{item.total}}
                                    </h4>
                                </div>
                                <div class="ap-text-right">
                                    <div class="widgets-icons bg-light-primary text-primary ms-auto">
                                        <i class="bx bxs-file"></i>
                                    </div>
                                </div>
                            </ap-grid>

                            <hr>

                            <ap-grid>
                                <div class="ap-width-expand">
                                    <small>
                                        THIS MONTH
                                    </small>
                                </div>
                                <div class="ap-text-right">
                                    <h5>
                                        {{item.month}}
                                    </h5>
                                    
                                </div>
                            </ap-grid>

                        </div>
                    </div>
                </div>
                
            </ap-grid>

            <div class="ap-text-center ap-margin-medium-bottom"
                v-if="documents.length > 7">
                <ap-button
                    :text="true"
                    :color="'primary'"
                    @click="showMore = !showMore">
                    <span v-if="!showMore">
                        Show More
                    </span>
                    <span v-else>
                        Show Less
                    </span>
                </ap-button>
            </div>
        </div>
        <div v-else>
            <ap-grid :gutter="'small'">
                <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l"
                    v-for="(item, index) in 3"
                    :key="index">
                    <div class="card radius-10">
                        <div class="card-body">
                            <ap-grid>
                                <div class="ap-width-expand">
                                    <ap-placeholder
                                        :size="'small'"/>
                                    <ap-placeholder
                                        class="ap-margin-small-top"
                                        :size="'medium'"/>
                                </div>
                                <div class="ap-text-right">
                                    <div class="widgets-icons bg-light-primary text-primary ms-auto">
                                        <i class="bx bxs-file"></i>
                                    </div>
                                </div>
                            </ap-grid>

                            <hr>

                             <ap-placeholder
                                class="ap-margin-small-top"
                                :size="'medium'"/>

                        </div>
                    </div>
                </div>
                
            </ap-grid>
        </div>
    </div>
</template>

<script>
import { mapGetters } from 'vuex';

import Http from '@/services';

import { Dater } from '@/utils';

export default
{
    data()
    {
        return {
            
            documents: [],
            documentsLoading: false,

            showMore: false,
        };
    },

    computed:
    {
        ...mapGetters({
            profile: 'myBarangay/selected',
            isLoading: 'myBarangay/isLoading',
        }),

        filteredData()
        {
            return this.documents.slice(0,6);
        },

        displayData()
        {
            if (this.showMore) return this.documents;
            return this.filteredData;
        },
    },

    created()
    {
        this.load();
    },

    methods:
    {
        async load()
        {
            const date = Dater.firstAndLastDateOfMonth();
            
            this.documentsLoading = true;

            const response = await Http.get(`/my-barangay/summary/documents?from=${date.firstDate}&to=${date.lastDate}`);

            this.documentsLoading = false;

            if (response.status == 200)
            {
                this.documents = response.data;
            }
        },
    },
};
</script>
