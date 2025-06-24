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
                            {{item.name}}
                        </h5>
                        <p class="ap-margin-remove">
                            {{item.case_level}}
                        </p>
                    </div>
                </ap-grid>
            </div>
            <div class="ap-text-right@m">
                <ap-button
                    :size="'small'"
                    :color="'primary'"
                    :outline="true"
                    @click="openModal('print')">
                    PRINT
                </ap-button>

                <span class="ap-margin-small-right ap-margin-small-left">
                    |
                </span>

                <router-link
                    v-permit:update="'app-cases'"
                    class="ap-button ap-button-outline-warning ap-button-small ap-button-full-rounded ap-margin-xsmall-right"
                    :to="`/cases/${$route.params.code}/edit/documents/${item.id}`">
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

            availableInputs: 
            {
                scheduled_date: 'Date of Schedule',
                scheduled_time: 'Time of Schedule',
                no_of_proceedings: 'No. of Proceedings',
                amicable_settlement_date: 'Date of Amicable Settlement',
                last_hearing_date: 'Last Hearing Date',
                warrant_officer: 'Warrant Officer',
                terms_and_conditions: 'Terms and Conditions',
            }
        };
    },

    computed:
    {
        createdBy()
        {
            return this.item.created_by.full_name;
        },
    },

    methods:
    {
        ...mapActions({
            select: 'appCaseDocument/select',
        }),

        openModal(name)
        {
            this.select(this.item);

            this.$parent.toggleModal(name, true);
        },
    },
};
</script>
