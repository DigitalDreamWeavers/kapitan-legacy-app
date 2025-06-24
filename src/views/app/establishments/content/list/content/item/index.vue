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
                                :src="item.owner_photo"
                                :label="item.owner_name[0]" />
                        </div>
                        <div class="ap-width-expand">
                            <h5 class="ap-margin-remove ap-point"
                                @click="toggle()">
                                {{item.name}}
                            </h5>
                            <p class="ap-margin-remove">
                                <span v-if="item.type">
                                    {{item.type}}
                                </span>
                                <span class="ap-text-italic"
                                    v-else>
                                    No type indicated
                                </span>
                                &middot;
                                {{item.owner_name}}
                            </p>

                            <div class="ap-margin-top">
                                <small class="ap-text-italic">
                                    DATE OF REGISTRATION: <span class="ap-text-bold">{{dateRegistered}}</span>
                                </small>
                            </div>
                            <div v-if="item.latest_document">
                                <small class="ap-text-italic">
                                    LAST DOCUMENT: <span class="ap-text-bold">{{item.latest_document.code}} ({{latestDocumentDate}}) </span>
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
                        v-permit:store="'app-documents'"
                        :color="'primary'"
                        :size="'small'"
                        :outline="true"
                        @click="openModal('manageDocument')">
                        GENERATE DOCUMENT
                    </ap-button>

                    <ap-button
                        v-permit:store="'my-barangay-sms'"
                        class="ap-margin-small-left"
                        :color="'primary'"
                        :size="'small'"
                        :outline="true"
                        :rounded="true"
                        @click="openModal('sendMessage')">
                        SEND MESSAGE
                    </ap-button>

                </div>
                <div class="ap-text-right@m">
                    <router-link
                        :to="`/establishments/${slugCode}`"
                        class="ap-button ap-button-small ap-button-outline-primary ap-button-full-rounded">
                        VIEW FULL INFO
                    </router-link>
                    <router-link
                        v-permit:update="'app-establishments'"
                        :to="`/establishments/${slugCode}/edit`"
                        class="ap-button ap-button-small ap-button-outline-warning ap-button-full-rounded">
                        EDIT
                    </router-link>
                    <ap-button
                        v-permit:destroy="'app-establishments'"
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
            establishment: 'appEstablishment/selected',
        }),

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

        hasEstablishment()
        {
            return Object.keys(this.establishment).length > 0;
        },

        dateRegistered()
        {
            return Dater.format(this.item.date_registered);
        },

        latestDocumentDate()
        {
            return Dater.format(this.item.latest_document.created_at);
        }
    },

    methods:
    {
        ...mapActions({
            select: 'appEstablishment/select',
        }),
        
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
