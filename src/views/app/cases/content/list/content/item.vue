<template>
    <li>
        <div class="ap-card ap-card-body ap-padding-small ap-card-hover">
            <ap-grid :gutter="'small'">
            <div class="ap-width-expand@m">
                <router-link
                    class="ap-link-reset ap-point"
                    :to="`/cases/${slugCode}`">
                    <h5 class="ap-margin-remove">
                        {{item.case_no}}
                    </h5>
                    <p class="ap-text-italic ap-margin-remove">
                        {{item.case_title}}
                    </p>
                </router-link>

                <div class="ap-margin-small-top">
                    <p class="ap-margin-remove">
                        <span class="ap-margin-right" style="font-size: 11px;">NATURE OF CASE:</span>  <span class="ap-text-italic ap-text-bold">{{item.nature_of_case}}</span>
                    </p>
                    <p class="ap-margin-remove">
                        <span class="ap-margin-right" style="font-size: 11px;">CASE FOR:</span>  <span class="ap-text-italic ap-text-bold">{{item.case_type}}</span>
                    </p>
                    <p class="ap-margin-remove">
                        <span class="ap-margin-right" style="font-size: 11px;">DATE FILED:</span>  <span class="ap-text-italic ap-text-bold">{{caseFiledDate}}</span>
                    </p>
                    <p class="ap-margin-remove">
                        <span class="ap-margin-right" style="font-size: 11px;">CASE LEVEL:</span>  <span class="ap-text-italic ap-text-bold">{{item.case_level}}</span>
                    </p>
                </div>
                

            </div>
            <div class="ap-text-right@m">
                <div>
                    <span class="badge bg-secondary">
                        {{item.barangay.city.name}}, {{item.barangay.province.name}}
                    </span>
                </div>
                <div class="ap-margin-small-top">
                    <div class="badge bg-primary"
                        style="font-size: 14px;">
                        {{item.barangay.barangay.name}}
                    </div>
                </div>

                <div class="ap-margin-small-top"
                    :data-tooltip="`CREATED FROM ${item.registered_domain.name}`">
                    <span class="badge bg-light" style="color: #6c757d;">
                        {{ item.registered_domain.name }}
                    </span>
                </div>

                <div class="ap-margin-top">
                    <small class="ap-text-italic"
                        :data-tooltip="item.created_at">
                        Created <ap-moment :datetime="item.created_at" />
                    </small>
                </div>
                <div class="ap-margin-xsmall-top">
                    <small class="ap-text-italic"
                        :data-tooltip="item.updated_at">
                        Updated <ap-moment :datetime="item.updated_at" />
                    </small>
                </div>
            </div>
        </ap-grid>
        
        <ap-grid :gutter="'small'">
            <div class="ap-width-expand@m">
                
                <router-link
                    v-permit:update="'app-cases'"
                    class="ap-button ap-button-outline-primary ap-button-small ap-button-full-rounded ap-margin-xsmall-right"
                    :to="`/cases/${slugCode}`">
                    VIEW CASE
                </router-link>

            </div>
            <div class="ap-text-right@m">

                <ap-button
                    v-permit:store="'my-barangay-sms'"
                    class="dropdown-toggle ap-margin-small-left"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                    :color="'primary'"
                    :size="'small'"
                    :outline="true"
                    :rounded="true">
                    SEND MESSAGE
                </ap-button>
                <ul class="dropdown-menu" style="padding-left: 0px;">
                    <li><a class="dropdown-item ap-point" @click="openModal('sendComplainantMessage')">COMPLAINANT</a></li>
                    <li><a class="dropdown-item ap-point" @click="openModal('sendRespondentMessage')">RESPONDENT</a></li>
                </ul>

                <router-link
                    v-permit:update="'app-cases'"
                    class="ap-button ap-button-outline-warning ap-button-small ap-button-full-rounded ap-margin-xsmall-right"
                    :to="`/cases/${slugCode}/edit`">
                    EDIT
                </router-link>
                
                <!-- <ap-button
                    v-permit:destroy="'app-cases'"
                    :color="'danger'"
                    :size="'small'"
                    :outline="true"
                    :rounded="true"
                    @click="openModal('delete')">
                    DELETE
                </ap-button> -->
            </div>
        </ap-grid>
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
        caseFiledDate()
        {
            return Dater.format(this.item.case_filed_date);
        },

        slugCode()
        {
            return this.item.slug
                ? this.item.slug.code
                : 'DELETED'
        },
    },

    methods:
    {
        ...mapActions({
            select: 'appCase/select',
        }),

        openModal(name)
        {
            this.select(this.item);

            this.$parent.toggleModal(name, true);
        },
    },
};
</script>
