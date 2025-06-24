<template>
    <li>
        <ap-grid
            :gutter="'small'">
            <div class="ap-width-expand@m">

                <ap-grid :gutter="'small'">
                    <div class="ap-width-fit-content">
                        <a class="ap-link-reset ap-point"
                            @click="openModal('updatePhoto')">
                            <ap-avatar
                                :shape="'circle'"
                                :src="item.photo"
                                :label="item.name[0]" />
                        </a>
                        
                    </div>
                    <div class="ap-width-expand">
                        <h5 class="ap-margin-remove">
                            {{item.name.toUpperCase()}}
                        </h5>
                        <small>
                            {{item.position.name}}
                        </small>
                        
                    </div>
                </ap-grid>
            </div>
            <div class="ap-text-right@m">
                <ap-button
                    :data-tooltip="show ? 'Hide Details':'Show Details'"
                    :color="'primary'"
                    :size="'small'"
                    :outline="true"
                    :rounded="true"
                    @click="toggleShow()">
                    {{show ? 'Hide':'Show'}}
                </ap-button>
                <ap-button
                    v-permit:update="'my-barangay-officials'"
                    :data-tooltip="'Update'"
                    :color="'warning'"
                    :size="'small'"
                    :outline="true"
                    :rounded="true"
                    @click="openModal('update')">
                    <i class="lni lni-pencil"></i>
                </ap-button>
                <ap-button
                    v-permit:destroy="'my-barangay-officials'"
                    :data-tooltip="'Delete'"
                    :color="'danger'"
                    :size="'small'"
                    :outline="true"
                    :rounded="true"
                    @click="openModal('delete')">
                    <i class="lni lni-trash"></i>
                </ap-button>
            </div>
        </ap-grid>

        <div class="ap-margin-top ap-padding-small"
            style="background: #f6f6f6;"
            v-if="show">
            <ap-grid
                :gutter="'small'">
                <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                    <p class="ap-text-bold ap-text-italic">
                        Committees:
                    </p>
                    <div v-if="item.committees.length">
                        
                        <div class="ap-margin-xsmall-left ap-margin-xsmall-right ap-margin-xsmall-top"
                            v-for="(committee, index) in item.committees"
                            :key="index">
                            <ap-chips
                                :item="{ value: committee }" />
                        </div>
                    </div>
                    <div class="ap-margin-top" v-else>
                        <p class="ap-text-italic">No committee yet</p>
                    </div>
                </div>
                <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                    <p class="ap-text-bold ap-text-italic">
                        Signature:
                    </p>
                    <a class="ap-link-reset"
                        @click="openModal('updateSignature')">

                        <ap-signature
                            :shape="'default'"
                            :src="item.signature"
                            :label="item.name[0]" />
                    </a>
                </div>
                <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                    <p class="ap-text-bold ap-text-italic">
                        Document Settings:
                    </p>
                    <p>
                        <i class="lni lni-checkmark ap-margin-right ap-text-success" v-show="item.show_certificate"></i>
                        <i class="lni lni-close ap-margin-right ap-text-danger" v-show="!item.show_certificate"></i>
                        SHOW IN CERTIFICATE
                    </p>
                    <p>
                        <i class="lni lni-checkmark ap-margin-right ap-text-success" v-show="item.show_certificate_photo"></i>
                        <i class="lni lni-close ap-margin-right ap-text-danger" v-show="!item.show_certificate_photo"></i>
                        SHOW PHOTO
                    </p>
                    <p>
                        <i class="lni lni-checkmark ap-margin-right ap-text-success" v-show="item.show_certificate_position"></i>
                        <i class="lni lni-close ap-margin-right ap-text-danger" v-show="!item.show_certificate_position"></i>
                        SHOW POSITION
                    </p>
                    <p>
                        <i class="lni lni-checkmark ap-margin-right ap-text-success" v-show="item.show_certificate_committees"></i>
                        <i class="lni lni-close ap-margin-right ap-text-danger" v-show="!item.show_certificate_committees"></i>
                        SHOW COMMITTEES
                    </p>
                </div>
            </ap-grid>
        </div>

        <div class="ap-margin-small-top"
            v-if="officialLoading">
            <ap-placeholder
                :size="'medium'" />
        </div>
        
    </li>
</template>

<script>
import { mapActions } from 'vuex';

import Http from '@/services';

export default
{
    props:
    {
        item: Object,
    },

    data()
    {
        return {
            show: false,

            official: {},
            officialLoading: false,
        };
    },

    computed:
    {
        hasOfficial()
        {
            return Object.keys(this.official).length > 0;
        }
    },

    methods:
    {
        ...mapActions({
            select: 'myBarangayOfficial/select',
        }),

        toggleShow()
        {
            this.show = !this.show;
        },

        openModal(name)
        {
            this.select(this.item);

            this.$parent.toggleModal(name, true);
        },
    },
};
</script>
