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
                {{blotter.blotter_no}}
            </h4>
            <ap-placeholder
                :size="'medium'"
                v-else />

             <p class="ap-text-italic ap-margin-remove"
                v-if="!isLoading('show')">
                {{blotter.blotter_title}}
            </p>
            <ap-placeholder
                :size="'small'"
                v-else />

            <div class="ap-margin-small-top"
                v-if="!isLoading('show')">
                <small>
                    INCIDENT TYPE:
                </small>
                <p class="ap-text-bold">
                    {{blotter.incident_type}}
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
                <span class="badge bg-primary ap-margin-xsmall-right"
                    style="font-size: 12px;">
                    {{blotter.barangay.barangay.name}}
                </span>
            </div>

            <div class="ap-margin-xsmall-top"
                v-if="!isLoading('show')">
                <span class="badge bg-secondary">
                    {{blotter.barangay.city.name}}, {{blotter.barangay.province.name}}
                </span>
            </div>

            <div class="ap-margin-xsmall-top"
                v-if="!isLoading('show')"
                :data-tooltip="`CREATED FROM ${blotter.registered_domain.name}`">
                <span class="badge bg-light" style="color: #6c757d;">
                    {{ blotter.registered_domain.name }}
                </span>
            </div>

            <hr>

            <div class="ap-margin-top"
                v-if="!isLoading('show')">

                <router-link
                    v-permit:update="'app-blotters'"
                    :to="`/blotters/${slugCode}/edit`"
                    class="ap-button ap-button-small ap-button-outline-warning ap-button-full-rounded">
                    EDIT
                </router-link>
                <!-- <ap-button
                    v-permit:destroy="'app-blotters'"
                    :color="'danger'"
                    :size="'small'"
                    :rounded="true"
                    :outline="true"
                    @click="openModal('delete')">
                    DELETE
                </ap-button> -->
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
</template>

<script>
import { mapGetters } from 'vuex';

import { Dater } from '@/utils';

export default
{
    computed:
    {
        ...mapGetters({
            blotter: 'appBlotter/selected',
            isLoading: 'appBlotter/isLoading',
        }),

        dateFiled()
        {
            return Dater.format(this.blotter.blotter_date);
        },

        slugCode()
        {
            return this.blotter.slug
                ? this.blotter.slug.code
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
