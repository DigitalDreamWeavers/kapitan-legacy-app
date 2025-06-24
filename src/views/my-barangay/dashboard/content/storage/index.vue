<template>
    <div>
         <div class="ap-margin-top"
            v-if="!isLoading">

            <ap-grid :gutter="'small'">
                <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                    <photos-component :count="count.photos" />
                </div>
                <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                    <records-component :count="count.records" />
                </div>
                <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                    <docs-component :count="count.externalDocs" />
                </div>
            </ap-grid>

        </div>

        <div v-else
            class="ap-text-center ap-margin-medium-top">
            <ap-loader
                :size="'medium'" />
        </div>
    </div>
</template>

<script>
import { mapGetters } from 'vuex';

import Http from '@/services';

import PhotosComponent  from './content/photos';
import RecordsComponent from './content/records';
import DocsComponent from './content/docs';

export default
{
    components:
    {
        PhotosComponent,
        RecordsComponent,
        DocsComponent,
    },

    data()
    {
        return {
            
            count:
            {
                photos:
                {
                    value: 0,
                    percentage: 0,
                },
                records:
                {
                    value: 0,
                    percentage: 0,
                },
                externalDocs:
                {
                    value: 0,
                    percentage: 0,
                },
            },
            isLoading: false,
        };
    },

    created()
    {
        this.load();
    },

    methods:
    {
        async load()
        {
            this.isLoading = true;

            const response = await Http.get(`/my-barangay/summary/storage`);
            
            this.isLoading = false;

            if (response.status == 200)
            {
                this.count.photos = this.formula(response.data.photos, 1000000); // 1000000kb = 1GB

                this.count.records = this.formula(response.data.records, 1000000); // 1000000kb = 1GB

                this.count.externalDocs = this.formula(response.data.externalDocs, 1000000); // 1000000kb = 1GB
            }
        },

        formula(value, max)
        {
            let valuePercentage = (value / max) * 100;
            let otherPercentage = 100 - valuePercentage;
            
            return {
                usage: valuePercentage,
                free: otherPercentage,
                kbSize: value,
                gbSize: value / max
            }
        }
    },
};
</script>
