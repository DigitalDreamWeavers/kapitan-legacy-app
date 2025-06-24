<template>
    <div class="card card-body ap-padding">

        <div class="ap-text-center">
            <a class="ap-link-reset ap-point ap-margin-xsmall-right"
                v-if="!isLoading('show')"
                @click="openModal('updateCityLogo')">
                <ap-avatar
                    :shape="'circle'"
                    :src="barangay.city_logo"
                    :label="'C'"
                    :size="'large'" />
            </a>

            <ap-placeholder
                v-else
                class="ap-placeholder-image-circle ap-margin-xsmall-right"
                :type="'image'"
                :width="'96px'"
                :height="'96px'" />

            <a class="ap-link-reset ap-point ap-margin-xsmall-right"
                v-if="!isLoading('show')"
                @click="openModal('updateBarangayLogo')">
                <ap-avatar
                    :shape="'circle'"
                    :src="barangay.barangay_logo"
                    :label="'B'"
                    :size="'large'" />
            </a>

            <ap-placeholder
                v-else
                class="ap-placeholder-image-circle ap-margin-xsmall-right"
                :type="'image'"
                :width="'96px'"
                :height="'96px'" />

            <a class="ap-link-reset ap-point"
                v-if="!isLoading('show')"
                @click="openModal('updateKabataanLogo')">
                <ap-avatar
                    :shape="'circle'"
                    :src="barangay.kabataan_logo"
                    :label="'SK'"
                    :size="'large'" />
            </a>

            <ap-placeholder
                v-else
                class="ap-placeholder-image-circle"
                :type="'image'"
                :width="'96px'"
                :height="'96px'" />

            <div class="ap-margin-top">
                <h4 class="ap-margin-remove"
                    v-if="!isLoading('show')">
                    BRGY {{barangay.barangay.name}}
                </h4>
                <ap-placeholder
                    class="ap-margin-xsmall-top"
                    v-else
                    :size="'medium'" />

                <p class="ap-margin-remove"
                    v-if="!isLoading('show')">
                    {{barangay.city.name}}, {{barangay.province.name}}
                </p>
                <ap-placeholder
                    v-else
                    :size="'small'"
                    :width="'80%'" />
            </div>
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
                        {{barangay.province_name}}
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
                        {{barangay.city_name}}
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
                        {{barangay.barangay_name}}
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
                        {{barangay.start_term}} ~ {{barangay.end_term}}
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
                        {{barangay.contact_no}}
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
                        {{barangay.address}}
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
                        "{{barangay.tagline}}"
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
                        STATUS:
                    </small>
                </div>
                <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l ap-text-right">
                    <a class="ap-link-reset ap-point"
                        v-if="!isLoading('show')"
                        @click="openModal('updateStatus')">
                        <div 
                            class="badge"
                            :class="statusClass">
                            {{statusName}}
                        </div>
                    </a>
                    <ap-placeholder
                        v-else
                        :size="'small'" />
                </div>
            </ap-grid>
        </div>

        <hr v-if="showDetails">

        <div class="ap-margin-top ap-text-center"
            v-if="!isLoading('show') && showDetails">
            <router-link
                data-tooltip="Update"
                class="ap-button ap-button-outline-warning ap-button-small ap-button-full-rounded ap-margin-xsmall-right"
                :to="`/administration/barangays/${slugCode}/edit`">
                <i class="lni lni-pencil"></i>
            </router-link>
            <ap-button
                data-tooltip="Delete"
                class=""
                :color="'danger'"
                :size="'small'"
                :outline="true"
                :rounded="true"
                @click="openModal('delete')">
                <i class="lni lni-trash"></i>
            </ap-button>
        </div>

        <a class="ap-text-center ap-margin-top ap-point"
            v-if="!isLoading('show')"
            @click="showDetails = !showDetails">
            <small>
                <i class="lni ap-margin-xsmall-right" :class="showDetails ? 'lni-chevron-up':'lni-chevron-down'"></i>
                {{showDetails ? 'HIDE':'SHOW'}} DETAILS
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
            barangay: 'adminBarangay/selected',
            isLoading: 'adminBarangay/isLoading',
        }),

        slugCode()
        {
            return this.barangay.slug
                ? this.barangay.slug.code
                : 'DELETED'
        },

        statusClass()
        {
            return {
                'bg-success': this.barangay.status,
                'bg-warning': !this.barangay.status
            }
        },

        statusName()
        {
            return this.barangay.status ? 'ACTIVE' : 'SUSPENDED';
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
