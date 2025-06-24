<template>
    <li>
        <div class="ap-card ap-card-body ap-padding-small ap-card-hover">
            <ap-grid :gutter="'small'">
            <div class="ap-width-expand@m">
                <ap-grid :gutter="'small'">
                    <div class="ap-width-fit-content">
                        <router-link
                            class="ap-link-reset ap-point"
                            :to="`/documents/${slugCode}`">
                            <ap-avatar
                                :shape="'default'"
                                :src="constituentPhoto"
                                :label="'AA'" />
                        </router-link>

                    </div>
                    <div class="ap-width-expand">
                        <router-link
                            class="ap-link-reset ap-point"
                            :to="`/documents/${slugCode}`">
                            <h5 class="ap-margin-remove">
                                {{item.code}}
                            </h5>
                        </router-link>
                        <small>
                            {{constituentName}}
                            &middot;
                            {{item.template.name}}
                        </small>

                        <div class="ap-margin-small-top">
                            <small class="ap-text-italic">
                                VALID UNTIL: <span class="ap-text-bold" :class="{ 'ap-text-danger': isExpired }">{{expirationDate}}</span>
                            </small>
                        </div>
                    </div>
                </ap-grid>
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

                <div class="ap-margin-xsmall-top">
                    <span class="badge bg-secondary">
                        {{item.constituent_type.name}}
                    </span>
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
            </div>
        </ap-grid>
        
        <ap-grid :gutter="'small'"
            class="ap-margin-top">
            <div class="ap-width-expand@m">
                <ap-button
                    :color="'primary'"
                    :size="'small'"
                    :outline="true"
                    :rounded="true"
                    @click="openModal('download')">
                    DOWNLOAD
                </ap-button>
            </div>
            <div class="ap-text-right@m">
                <router-link
                    class="ap-button ap-button-outline-warning ap-button-small ap-button-full-rounded ap-margin-xsmall-right"
                    :to="`/documents/${slugCode}/edit`">
                    EDIT
                </router-link>
                
                <ap-button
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
        constituent()
        {
            return this.item.constituent;
        },

        constituentName()
        {
            if (this.item.constituent_type.id == 2)
            {
                return `${this.constituent.last_name}, ${this.constituent.first_name} ${this.constituent.middle_name ? this.constituent.middle_name : ''}`;
            }
            else if (this.item.constituent_type.id == 3)
            {
                return `${this.constituent.owner_name}`;
            }
            else if (this.item.constituent_type.id == 4)
            {
                return `${this.constituent.owner_name}`;
            }
            else
            {
                return this.item.constituent_type.name;
            }
        },

        constituentPhoto()
        {
            if (this.item.constituent_type.id == 2)
            {
                return `${this.constituent.photo}`;
            }
            else if (this.item.constituent_type.id == 3)
            {
                return `${this.constituent.owner_photo}`;
            }
            else if (this.item.constituent_type.id == 4)
            {
                return `${this.constituent.owner_photo}`;
            }
            else
            {
                return '';
            }
        },

        issuanceDate()
        {
            return Dater.format(this.item.issuance_date);
        },

        expirationDate()
        {
            return Dater.format(this.item.expiration_date);
        },

        isExpired()
        {
            return Dater.isExpired(this.item.expiration_date); 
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
            select: 'appDocument/select',
        }),

        openModal(name)
        {
            this.select(this.item);

            this.$parent.toggleModal(name, true);
        },
    },
};
</script>
