<template>
    <div class="card card-body ap-padding">

        <div class="ap-inline ap-text-center">
            <a class="ap-link-reset ap-point"
                v-if="!isLoading('show')"
                @click="openModal('updateBarangayLogo')">
                <ap-avatar
                    :shape="'circle'"
                    :src="profile.barangay_logo"
                    :label="'B'"
                    :size="'large'" />
            </a>

            <ap-placeholder
                v-else
                class="ap-placeholder-image-circle ap-margin-xsmall-right"
                :type="'circle'"
                :width="'96px'"
                :height="'96px'" />

            <a class="ap-link-reset ap-point"
                v-if="!isLoading('show')"
                v-show="isKapitan"
                @click="openModal('updateCityLogo')">
                <ap-avatar
                    :shape="'circle'"
                    :src="profile.city_logo"
                    :label="'C'"
                    :size="'large'" />
            </a>

            <ap-placeholder
                v-else
                class="ap-placeholder-image-circle ap-margin-xsmall-right"
                :type="'circle'"
                :width="'96px'"
                :height="'96px'" />

            <a class="ap-link-reset ap-point"
                v-if="!isLoading('show')"
                v-show="isKabataan"
                @click="openModal('updateKabataanLogo')">
                <ap-avatar
                    :shape="'circle'"
                    :src="profile.kabataan_logo"
                    :label="'SK'"
                    :size="'large'" />
            </a>

            <ap-placeholder
                v-else
                class="ap-placeholder-image-circle ap-margin-xsmall-right"
                :type="'circle'"
                :width="'96px'"
                :height="'96px'" />
        </div>
        
        <div class="ap-margin-top ap-text-center">
            <h4 class="ap-margin-remove"
                v-if="!isLoading('show')">
                BRGY {{profile.barangay.name.toUpperCase()}}
            </h4>
            <ap-placeholder
                v-else
                class="ap-margin-small-top"
                :size="'medium'" />

            <p class="ap-margin-remove"
                v-if="!isLoading('show')">
                {{profile.city.name.toUpperCase()}}, {{profile.province.name}}
            </p>
            <ap-placeholder
                v-else
                class="ap-margin-xsmall-top"
                :size="'medium'" />
        </div>

        <div class="ap-margin-top"
            v-if="showDetails">

            <p class="ap-text-bold ap-text-italic">DOCUMENT DETAILS:</p>

            <ap-grid :gutter="'small'"
                class="ap-margin-xsmall-top ap-flex-middle">
                <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                    <small>
                        PROVINCE
                    </small>
                </div>
                <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l ap-text-right">
                    <h6 v-if="!isLoading('show')">
                        {{profile.province_name}}
                    </h6>
                    <ap-placeholder
                        v-else
                        :size="'small'" />
                </div>
            </ap-grid>

            <ap-grid :gutter="'small'"
                class="ap-margin-xsmall-top ap-flex-middle">
                <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                    <small>
                        CITY
                    </small>
                </div>
                <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l ap-text-right">
                    <h6 v-if="!isLoading('show')">
                        {{profile.city_name}}
                    </h6>
                    <ap-placeholder
                        v-else
                        :size="'small'" />
                </div>
            </ap-grid>

            <ap-grid :gutter="'small'"
                class="ap-margin-xsmall-top ap-flex-middle">
                <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                    <small>
                        BARANGAY
                    </small>
                </div>
                <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l ap-text-right">
                    <h6 v-if="!isLoading('show')">
                        {{profile.barangay_name}}
                    </h6>
                    <ap-placeholder
                        v-else
                        :size="'small'" />
                </div>
            </ap-grid>

            <ap-grid :gutter="'small'"
                class="ap-margin-xsmall-top ap-flex-middle">
                <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                    <small>
                        OFFICIALS TERM:
                    </small>
                </div>
                <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l ap-text-right">
                    <h6 v-if="!isLoading('show')">
                        {{profile.start_term}} ~ {{profile.end_term}}
                    </h6>
                    <ap-placeholder
                        v-else
                        :size="'small'" />
                </div>
            </ap-grid>

            <ap-grid :gutter="'small'"
                class="ap-margin-xsmall-top ap-flex-middle">
                <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                    <small>
                        CONTACT NO:
                    </small>
                </div>
                <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l ap-text-right">
                    <h6 v-if="!isLoading('show')">
                        {{profile.contact_no}}
                    </h6>
                    <ap-placeholder
                        v-else
                        :size="'small'" />
                </div>
            </ap-grid>

            <ap-grid :gutter="'small'"
                class="ap-margin-xsmall-top ap-flex-middle">
                <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                    <small>
                        ADDRESS:
                    </small>
                </div>
                <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l ap-text-right">
                    <h6 v-if="!isLoading('show')">
                        {{profile.address}}
                    </h6>
                    <ap-placeholder
                        v-else
                        :size="'small'" />
                </div>
            </ap-grid>

            <ap-grid :gutter="'small'"
                class="ap-margin-xsmall-top ap-flex-middle">
                <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                    <small>
                        TAGLINE:
                    </small>
                </div>
                <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l ap-text-right">
                    <h6 v-if="!isLoading('show')">
                        "{{profile.tagline}}"
                    </h6>
                    <ap-placeholder
                        v-else
                        :size="'small'" />
                </div>
            </ap-grid>
        </div>

        <hr v-if="showDetails">

        <div class="ap-margin-small-top ap-text-center"
            v-if="!isLoading('show') && showDetails">
            <ap-button
                v-permit:update="'my-barangay-profile'"
                data-tooltip="Update"
                class="ap-margin-xsmall-right"
                :color="'warning'"
                :size="'small'"
                :outline="true"
                @click="openModal('update')">
                <i class="lni lni-pencil ap-margin-small-right"></i> UPDATE
            </ap-button>
        </div>

        <a class="ap-text-center ap-margin-top ap-point"
            v-if="!isLoading('show')"
            @click="showDetails = !showDetails">
            <small>
                <i class="lni ap-margin-xsmall-right" :class="showDetails ? 'lni-chevron-up':'lni-chevron-down'"></i>
                {{showDetails ? 'HIDE':'SHOW'}} DOCUMENT DETAILS
            </small>
        </a>
    </div>
</template>

<script>
import { mapGetters } from 'vuex';

export default
{
    data()
    {
        return {
            showDetails: false,
        };
    },

    computed:
    {
        ...mapGetters({
            profile: 'myBarangay/selected',
            isLoading: 'myBarangay/isLoading',
        }),

        isKapitan()
        {
            return process.env.APP_DOMAIN_REGISTRATION == 1;
        },

        isKabataan()
        {
            return process.env.APP_DOMAIN_REGISTRATION == 2;
        },
    },

    methods:
    {
        openModal(name)
        {
            this.$parent.toggleModal(name, true);
        },
    },
};
</script>
