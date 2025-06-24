<template>
    <div class="card card-body ap-padding">

        <div class="ap-text-center">
            <ap-avatar
                v-if="!isLoading('show')"
                :shape="'default'"
                :size="'xxlarge'"
                :src="building.owner_photo"
                :label="building.owner_name[0]" />
            <ap-placeholder
                v-else
                :type="'image'"
                :width="'160px'"
                :height="'160px'" />

            <h5 class="ap-margin-small-top"
                v-if="!isLoading('show')">
                {{building.owner_name}}
            </h5>
            <ap-placeholder
                :size="'medium'"
                v-else />

            <p class="ap-text-bold ap-margin-remove"
                v-if="!isLoading('show')">
                {{building.classification.name}}
            </p>
            <ap-placeholder
                :size="'small'"
                v-else />

           <div class="ap-margin-small-top"
                v-if="!isLoading('show')">
                <span class="badge bg-primary ap-margin-xsmall-right"
                    style="font-size: 12px;">
                    {{building.barangay.name}}
                </span>
            </div>

            <div class="ap-margin-xsmall-top"
                v-if="!isLoading('show')">
                <span class="badge bg-secondary">
                    {{building.city.name}}, {{building.province.name}}
                </span>
            </div>

            <div class="ap-margin-xsmall-top"
                v-if="!isLoading('show')"
                :data-tooltip="`REGISTERED FROM ${building.registered_domain.name}`">
                <span class="badge bg-light" style="color: #6c757d;">
                    {{ building.registered_domain.name }}
                </span>
            </div>

            <div class="ap-margin-small-top"
                v-if="!isLoading('show')">
                <small>
                    DATE OF REGISTRATION:
                </small>
                <p class="ap-text-bold">
                    {{dateRegistered}}
                </p>
            </div>

            <hr>

            <div class="ap-margin-top"
                v-if="!isLoading('show')">
                <ap-button
                    :color="'warning'"
                    :size="'small'"
                    :rounded="true"
                    :outline="true"
                    @click="openModal('updatePhoto')">
                    CHANGE PHOTO
                </ap-button>
                <router-link
                    :to="`/buildings/${slugCode}/edit`"
                    class="ap-button ap-button-small ap-button-outline-warning ap-button-full-rounded">
                    EDIT
                </router-link>
                <ap-button
                    :color="'danger'"
                    :size="'small'"
                    :rounded="true"
                    :outline="true"
                    @click="openModal('delete')">
                    DELETE
                </ap-button>
            </div>

            <div class="ap-margin-small-top"
                v-if="!isLoading('show')">
                <ap-button
                    :color="'primary'"
                    :size="'small'"
                    :rounded="true"
                    :outline="true"
                    @click="openModal('manageDocument')">
                    GENERATE DOCUMENT
                </ap-button>
            </div>

            <div class="ap-margin-small-top"
                v-if="!isLoading('show')">
                <ap-button
                    v-permit:store="'my-barangay-sms'"
                    :color="'primary'"
                    :size="'small'"
                    :rounded="true"
                    :outline="true"
                    @click="openModal('sendMessage')">
                    SEND MESSAGE
                </ap-button>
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
            building: 'appBuilding/selected',
            isLoading: 'appBuilding/isLoading',
        }),

        slugCode()
        {
            return this.building.slug
                ? this.building.slug.code
                : 'DELETED'
        },

        dateRegistered()
        {
            return Dater.format(this.building.date_registered);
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
