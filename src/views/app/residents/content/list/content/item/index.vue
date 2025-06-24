<template>
    <li>
        <div class="ap-card ap-card-body ap-padding-small ap-card-hover"
            :class="{ 'ap-box-shadow-small': showProfile}">
            <ap-grid :gutter="'small'"
                class="ap-flex-middle">
                <div class="ap-width-expand@m">
                    <ap-grid :gutter="'small'">
                        <div class="ap-width-fit-content">

                            <ap-avatar
                                :shape="'default'"
                                :src="item.photo"
                                :label="initials" />
                        </div>
                        <div class="ap-width-expand">
                            <h5 class="ap-margin-remove ap-point"
                                @click="toggle()">
                                {{fullName}}
                                <span class="badge bg-secondary ap-margin-small-left"
                                    style="font-size: 10px;"
                                    v-if="item.other_barangay_record_count"
                                    :data-tooltip="`${item.other_barangay_record_count} record found on other ${item.other_barangay_record_count > 1 ? 'barangays':'barangay'}`">
                                    <i class="lni lni-flag-alt"></i> {{item.other_barangay_record_count}}
                                </span>
                                <span class="badge bg-danger ap-margin-small-left"
                                    style="font-size: 10px;"
                                    v-if="item.cases_count"
                                    :data-tooltip="`${item.cases_count} ${item.cases_count > 1 ? 'cases': 'case'} associated found`">
                                    <i class="lni lni-flag-alt"></i> {{item.cases_count}}
                                </span>
                            </h5>
                            <p class="ap-margin-remove">
                                {{item.code}}
                                &middot;
                                {{item.gender.name}}
                                &middot;
                                {{age}} yrs old
                            </p>

                            <div class="ap-margin-top">
                                <small class="ap-text-italic">
                                    DATE OF REGISTRATION: <span class="ap-text-bold">{{dateRegistered}}</span>
                                </small>
                            </div>
                            <div v-if="item.latest_document.template.name">
                                <small class="ap-text-italic">
                                    LAST DOCUMENT: <span class="ap-text-bold">{{item.latest_document.template.name}} ({{latestDocumentDate}}) </span>
                                </small>
                            </div>
                            
                        </div>
                    </ap-grid>
                </div>
                <div class="ap-text-right@m">
                    <div>
                        <span class="badge bg-secondary">
                            {{item.city.name}}, {{item.province.name}}
                        </span>
                    </div>
                    <div class="ap-margin-small-top">
                        <div class="badge bg-primary"
                            style="font-size: 14px;">
                            {{item.barangay.name}}
                        </div>
                    </div>
                    <div class="ap-margin-small-top"
                        :data-tooltip="`REGISTERED FROM ${item.registered_domain.name}`">
                        <span class="badge bg-light" style="color: #6c757d;">
                            {{ item.registered_domain.name }}
                        </span>
                    </div>

                    <div class="ap-margin-top">
                        <small class="ap-text-italic">
                            Created <ap-moment :datetime="item.created_at" />
                        </small>
                    </div>
                </div>
            </ap-grid>

            <div class="ap-margin-top ap-padding-small"
                style="background: #f6f6f6;"
                v-if="showProfile">

                <profile-component />

            </div>

            <ap-grid :gutter="'small'"
                class="ap-margin-top ap-margin-bottom">
                <div class="ap-width-expand@m">
                    <ap-button
                        v-show="isKapitan"
                        v-permit:store="'app-documents'"
                        :color="'primary'"
                        :size="'small'"
                        :outline="true"
                        @click="openModal('manageDocument')">
                        GENERATE DOCUMENT
                    </ap-button>
                    <ap-button
                        class="ap-margin-small-left"
                        :color="'primary'"
                        :size="'small'"
                        :outline="true"
                        @click="openModal('generateID')">
                        GENERATE ID
                    </ap-button>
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
                <div class="ap-text-right@m">
                    <router-link
                        :to="`/residents/${slugCode}`"
                        class="ap-button ap-button-small ap-button-outline-primary ap-button-full-rounded">
                        VIEW FULL INFO
                    </router-link>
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
                        :outline="true"
                        :rounded="true"
                        @click="openModal('delete')">
                        DELETE
                    </ap-button>
                </div>
            </ap-grid>

        </div>
    </li>
</template>

<script>
import { mapActions, mapGetters } from 'vuex';

import Http from '@/services';

import { Dater } from '@/utils';

import ProfileComponent from './content/profile';

export default
{
    components:
    {
        ProfileComponent,
    },

    props:
    {
        item: Object,
    },

    data()
    {
        return {
            showProfile: false,

            profile: {},
            profileLoading: false,
        };
    },

    computed:
    {
        ...mapGetters({
            resident: 'appResident/selected',
        }),
        
        initials()
        {
            return `${this.item.first_name[0]}${this.item.last_name[0]}`;
        },

        fullName()
        {
            return `${this.item.last_name}, ${this.item.first_name} ${this.item.middle_name ? this.item.middle_name : ''}`;
        },

        age()
        {
            return Dater.age(this.item.date_of_birth);
        },

        slugCode()
        {
            return this.item.slug
                ? this.item.slug.code
                : 'DELETED'
        },

        hasProfile()
        {
            return Object.keys(this.profile).length > 0;
        },

        hasResident()
        {
            return Object.keys(this.resident).length > 0;
        },

        dateRegistered()
        {
            return Dater.format(this.item.date_registered);
        },

        latestDocumentDate()
        {
            return Dater.format(this.item.latest_document.issuance_date);
        },

        isKapitan()
        {
            return process.env.APP_DOMAIN_REGISTRATION == 1;
        }
    },

    methods:
    {
        ...mapActions({
            select: 'appResident/select',
        }),

        async load()
        {
            if (!this.hasProfile)
            {
                this.profileLoading = true;

                const response = await Http.get(`/resident/${this.resident.slug.code}/profile`);

                this.profileLoading = false;

                if (response.status == 200)
                {
                    this.profile = response.data;
                }
            }
        },

        toggle()
        {
            this.select(this.item);

            this.showProfile = !this.showProfile;
        },

        openModal(name)
        {
            this.select(this.item);

            this.$parent.toggleModal(name, true);
        },
    },
};
</script>
