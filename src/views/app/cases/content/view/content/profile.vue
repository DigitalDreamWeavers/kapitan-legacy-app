<template>
    <div class="card card-body ap-padding">

        <div class="ap-text-center">
            <div class="ap-avatar ap-avatar-xlarge">
                <div class="ap-avatar-content">
                    <div>
                        <span class="ap-avatar-label">
                            <i class="bx bx-folder"></i>
                        </span>
                    </div>
                </div>
            </div>

            <h4 class="ap-margin-small-top"
                v-if="!isLoading('show')">
                {{brgyCase.case_no}}
            </h4>
            <ap-placeholder
                :size="'medium'"
                v-else />

             <p class="ap-text-italic ap-margin-remove"
                v-if="!isLoading('show')">
                {{brgyCase.case_title}}
            </p>
            <ap-placeholder
                :size="'small'"
                v-else />

            <div class="ap-margin-small-top"
                v-if="!isLoading('show')">
                <small>
                    CASE FOR:
                </small>
                <p class="ap-text-bold">
                    {{brgyCase.case_type}}
                </p>
            </div>

            <div class="ap-margin-small-top"
                v-if="!isLoading('show')">
                <small>
                    NATURE OF CASE:
                </small>
                <p class="ap-text-bold">
                    {{brgyCase.nature_of_case}}
                </p>
            </div>

            <div class="ap-margin-small-top"
                v-if="!isLoading('show')">
                <small>
                    DATE FILED:
                </small>
                <p class="ap-text-bold">
                    {{dateFiled}}
                </p>
            </div>

            <div class="ap-margin-small-top"
                v-if="!isLoading('show')">
                <small>
                    CASE LEVEL:
                </small>
                <p class="ap-text-bold">
                    {{brgyCase.case_level}}
                </p>
            </div>

            <div class="ap-margin-small-top"
                v-if="!isLoading('show')">
                <span class="badge bg-primary ap-margin-xsmall-right"
                    style="font-size: 12px;">
                    {{brgyCase.barangay.barangay.name}}
                </span>
            </div>

            <div class="ap-margin-xsmall-top"
                v-if="!isLoading('show')">
                <span class="badge bg-secondary">
                    {{brgyCase.barangay.city.name}}, {{brgyCase.barangay.province.name}}
                </span>
            </div>

            <div class="ap-margin-xsmall-top"
                v-if="!isLoading('show')"
                :data-tooltip="`CREATED FROM ${brgyCase.registered_domain.name}`">
                <span class="badge bg-light" style="color: #6c757d;">
                    {{ brgyCase.registered_domain.name }}
                </span>
            </div>

            <hr>

            <div class="ap-margin-top"
                v-if="!isLoading('show')">

                <router-link
                    v-permit:update="'app-cases'"
                    :to="`/cases/${slugCode}/edit`"
                    class="ap-button ap-button-small ap-button-outline-warning ap-button-full-rounded">
                    EDIT
                </router-link>
                <!-- <ap-button
                    v-permit:destroy="'app-cases'"
                    :color="'danger'"
                    :size="'small'"
                    :rounded="true"
                    :outline="true"
                    @click="openModal('delete')">
                    DELETE
                </ap-button> -->
            </div>

            <div class="ap-margin-small-top"
                v-if="!isLoading('show')">
                <div class="ap-inline">
                    <ap-button
                        class="ap-margin-small-top"
                        :color="'primary'"
                        :size="'small'"
                        :outline="true"
                        :rounded="true"
                        @click="openModal('manageDocument')">
                        <i class="lni lni-printer ap-margin-small-right"></i> GENERATE DOCUMENT
                    </ap-button>
                </div>

                <div class="ap-margin-top">
                    <ap-button
                        v-permit:store="'my-barangay-sms'"
                        class="dropdown-toggle"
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
                </div>
            </div>
        </div>

    </div>
</template>

<script>
import { mapGetters } from 'vuex';

import { Dater } from '@/utils';

export default
{
    computed:
    {
        ...mapGetters({
            brgyCase: 'appCase/selected',
            isLoading: 'appCase/isLoading',
            templates: 'appCase/templates'
        }),

        dateFiled()
        {
            return Dater.format(this.brgyCase.case_filed_date);
        },

        slugCode()
        {
            return this.brgyCase.slug
                ? this.brgyCase.slug.code
                : 'DELETED'
        },
    },

    methods:
    {
        openModal(name)
        {
            this.$parent.toggleModal(name, true);
        },
    },
}
</script>
