<template>
    <li>
        <ap-grid
            :gutter="'small'">
            <div class="ap-width-expand@m">
                <ap-grid :gutter="'small'">
                    <div class="ap-width-fit-content">
                        <i class="bx bx-folder" style="font-size: 26px;"></i>
                    </div>
                    <div class="ap-width-expand">
                        <h5 class="ap-margin-remove">
                            {{item.case.case_no}}
                        </h5>
                        <p class="ap-margin-xsmall-top ap-margin-xsmall-bottom">
                            {{item.role.name}}
                            &middot;
                            {{caseFiledDate}}
                        </p>

                        <div>
                            <span
                                class="badge ap-margin-xsmall-right"
                                :class="statusClass"
                                style="font-size: 12px;">
                                {{!item.is_confirmed ? 'FOR VERIFICATION' : 'VERIFIED'}}
                            </span>
                        </div>
                        
                    </div>
                </ap-grid>
            </div>
            <div class="ap-text-right@m">
                
                <ap-button
                    v-if="!item.is_confirmed"
                    :size="'small'"
                    :color="'success'"
                    :outline="true"
                    @click="openModal('confirm')">
                    CONFIRM
                </ap-button>
                
                <ap-button
                    v-if="!item.is_confirmed"
                    :size="'small'"
                    :color="'warning'"
                    :outline="true"
                    @click="openModal('delete')">
                    MISSMATCH
                </ap-button>
                
                <ap-button
                    v-if="item.is_confirmed"
                    :size="'small'"
                    :color="'secondary'"
                    :outline="true"
                    @click="openModal('pending')">
                    VERIFY AGAIN
                </ap-button>
            </div>
        </ap-grid>

        <div class="ap-text-right">
            <small class="ap-text-italic">
                Created <ap-moment :datetime="item.created_at" />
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

    computed:
    {
        createdBy()
        {
            return this.item.created_by.full_name;
        },

        caseFiledDate()
        {
            return Dater.format(this.item.case.case_filed_date);
        },

        statusClass()
        {
            return {
                'bg-secondary': !this.item.is_confirmed,
                'bg-success': this.item.is_confirmed
            };
        },
    },

    methods:
    {
        ...mapActions({
            select: 'appResidentCase/select',
        }),

        openModal(name)
        {
            this.select(this.item);

            this.$parent.toggleModal(name, true);
        },
    },
};
</script>
