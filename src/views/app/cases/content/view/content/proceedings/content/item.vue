<template>
    <li>
        <ap-grid
            :gutter="'small'"
            class="ap-flex-middle">
            <div class="ap-width-expand@m">
                <ap-grid :gutter="'small'">
                    <div class="ap-width-fit-content">
                        <i class="bx bx-file" style="font-size: 26px;"></i>
                    </div>
                    <div class="ap-width-expand">
                        <h5 class="ap-margin-remove">
                            PROCEEDING # {{item.proceeding_no}}
                        </h5>
                        <p class="ap-margin-remove">
                            {{item.case_level}} LEVEL
                            &middot;
                            {{scheduledDate}}
                            &middot;
                            {{item.scheduled_time}}
                        </p>
                    </div>
                </ap-grid>
            </div>
            <div class="ap-text-right@m">
                <!-- <ap-button
                    :size="'small'"
                    :color="'primary'"
                    :outline="true"
                    @click="openModal('print')">
                    PRINT
                </ap-button>

                <span class="ap-margin-small-right ap-margin-small-left">
                    |
                </span> -->

                <router-link
                    v-permit:update="'app-cases'"
                    class="ap-button ap-button-outline-warning ap-button-small ap-button-full-rounded ap-margin-xsmall-right"
                    :to="`/cases/${$route.params.code}/edit/proceedings/${item.id}`">
                    EDIT
                </router-link>
                <ap-button
                    :size="'small'"
                    :color="'danger'"
                    :outline="true"
                    @click="openModal('delete')">
                    DELETE
                </ap-button>
            </div>
        </ap-grid>

        <div class="ap-margin-top">
            <p class="ap-margin-remove"
                v-show="!show">
                {{shortenedProceeding}}
                <small v-if="item.proceedings.length > 200">
                    <a class="ap-link-reset ap-text-primary ap-point" @click="show = true">SHOW MORE</a>
                </small>
            </p>
            <div style="white-space: pre-wrap;"
                v-show="show"
                v-html="item.proceedings">
            </div>
            <small v-if="show">
                <a class="ap-link-reset ap-text-primary ap-point" @click="show = false">SHOW LESS</a>
            </small>
        </div>

        <div class="ap-text-right ap-margin-small-top">
            <small class="ap-text-italic">
                Created by {{createdBy}}
                &middot;
                <ap-moment :datetime="item.created_at" />
            </small>
        </div>
    </li>
</template>

<script>
import { mapActions } from 'vuex';

import { Dater } from '@/utils';

export default
{
    props:
    {
        item: Object,
    },
    
    data()
    {
        return {
            show: false,
        };
    },

    computed:
    {
        shortenedProceeding()
        {
            return `${this.item.proceedings.substring(0,200)} ${this.item.proceedings.length > 200 ? '...':''}`;
        },

        scheduledDate()
        {
            return Dater.format(this.item.scheduled_date);
        },

        createdBy()
        {
            return this.item.created_by.full_name;
        },
    },

    methods:
    {
        ...mapActions({
            select: 'appCaseProceeding/select',
        }),

        openModal(name)
        {
            this.select(this.item);

            this.$parent.toggleModal(name, true);
        },
    },
};
</script>
