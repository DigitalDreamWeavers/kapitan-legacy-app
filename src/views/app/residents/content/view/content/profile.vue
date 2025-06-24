<template>
    <div class="card card-body ap-padding">

        <div class="ap-text-center">
            <ap-avatar
                v-if="!isLoading('show')"
                :shape="'default'"
                :size="'xxlarge'"
                :src="resident.photo"
                :label="initials" />
            <ap-placeholder
                v-else
                :type="'image'"
                :width="'160px'"
                :height="'160px'" />

            <h4 class="ap-margin-small-top"
                v-if="!isLoading('show')">
                {{fullName}}
                <span class="badge bg-secondary ap-margin-small-left"
                    style="font-size: 10px;"
                    v-if="resident.other_barangay_record_count"
                    :data-tooltip="`${resident.other_barangay_record_count} record found on other ${resident.other_barangay_record_count > 1 ? 'barangays':'barangay'}`">
                    <i class="lni lni-flag-alt"></i> {{resident.other_barangay_record_count}}
                </span>
            </h4>
            <ap-placeholder
                :size="'medium'"
                v-else />

             <p class="ap-margin-remove"
                v-if="!isLoading('show')">
                {{resident.code}}
            </p>
            <ap-placeholder
                :size="'small'"
                v-else />

             <p class="ap-margin-xsmall-top"
                v-if="!isLoading('show')">
                {{resident.gender.name}}
                &middot;
                {{age}} yrs old
            </p>
            <ap-placeholder
                :size="'small'"
                v-else />

            <div class="ap-margin-small-top"
                v-if="!isLoading('show')">
                <span class="badge bg-primary ap-margin-xsmall-right"
                    style="font-size: 12px;">
                    {{resident.barangay.name}}
                </span>
            </div>

            <div class="ap-margin-xsmall-top"
                v-if="!isLoading('show')">
                <span class="badge bg-secondary">
                    {{resident.city.name}}, {{resident.province.name}}
                </span>
            </div>

            <div class="ap-margin-xsmall-top"
                v-if="!isLoading('show')"
                :data-tooltip="`REGISTERED FROM ${resident.registered_domain.name}`">
                <span class="badge bg-light" style="color: #6c757d;">
                    {{ resident.registered_domain.name }}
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
                    v-permit:update="'app-residents'"
                    :color="'warning'"
                    :size="'small'"
                    :rounded="true"
                    :outline="true"
                    @click="openModal('updatePhoto')">
                    CHANGE PHOTO
                </ap-button>
                <router-link
                    v-permit:update="'app-residents'"
                    :to="`/residents/${slugCode}/edit`"
                    class="ap-button ap-button-small ap-button-outline-warning ap-button-full-rounded">
                    EDIT
                </router-link>
                <ap-button
                    v-permit:destroy="'app-residents'"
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
                    v-show="isKapitan"
                    v-permit:store="'app-documents'"
                    :color="'primary'"
                    :size="'small'"
                    :rounded="true"
                    :outline="true"
                    @click="openModal('manageDocument')">
                    GENERATE DOCUMENT
                </ap-button>
                <ap-button
                    class="ap-margin-xsmall-left"
                    :color="'primary'"
                    :size="'small'"
                    :rounded="true"
                    :outline="true"
                    @click="openModal('generateID')">
                    GENERATE ID
                </ap-button>
            </div>

            <div class="ap-margin-small-top"
                v-if="!isLoading('show')">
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
                    <li><a class="dropdown-item" href="#" @click="openModal('sendMessage')">RESIDENT</a></li>
                    <li><a class="dropdown-item" href="#" @click="openModal('sendEmergencyMessage')">EMERGENCY CONTACT</a></li>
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
            resident: 'appResident/selected',
            isLoading: 'appResident/isLoading',
        }),

        fullName()
        {
            return `${this.resident.last_name}, ${this.resident.first_name} ${this.resident.middle_name?this.resident.middle_name:''}`;
        },

        initials()
        {
            return `${this.resident.first_name[0]}${this.resident.last_name[0]}`;
        },

        age()
        {
            return Dater.age(this.resident.date_of_birth);
        },

        dateRegistered()
        {
            return Dater.format(this.resident.date_registered);
        },

        slugCode()
        {
            return this.resident.slug
                ? this.resident.slug.code
                : 'DELETED'
        },

        isKapitan()
        {
            return process.env.APP_DOMAIN_REGISTRATION == 1;
        }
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
