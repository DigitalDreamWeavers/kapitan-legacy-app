<template>
    <div class="card card-body ap-padding">
        <div class="ap-text-center">
            <ap-avatar
                v-if="!isLoading('show')"
                :src="constituentPhoto"
                :shape="'default'"
                :label="'AA'"
                :size="'xlarge'" />
            <ap-placeholder
                v-else
                :type="'image'"
                :width="'120px'"
                :height="'120px'" />

            <h4 class="ap-margin-remove"
                v-if="!isLoading('show')">
                {{document.code}}
            </h4>
            <ap-placeholder
                class="ap-margin-xsmall-top"
                v-else
                :size="'medium'" />

            <p class="ap-margin-remove"
                v-if="!isLoading('show')">
                {{constituentName}}
            </p>
            <ap-placeholder
                class="ap-margin-xsmall-top"
                v-else
                :size="'small'" />

            <p class="ap-margin-remove"
                v-if="!isLoading('show')">
                {{template.name}}
            </p>
            <ap-placeholder
                class="ap-margin-xsmall-top"
                v-else
                :size="'small'" />

            <div class="ap-margin-xsmall-top"
                v-if="!isLoading('show')">
                <span class="badge bg-secondary">
                    {{document.constituent_type.name}}
                </span>
            </div>

            <div class="ap-margin-xsmall-top"
                v-if="!isLoading('show')"
                :data-tooltip="`CREATED FROM ${document.registered_domain.name}`">
                <span class="badge bg-light" style="color: #6c757d;">
                    {{ document.registered_domain.name }}
                </span>
            </div>

            <hr>

            <div class="ap-margin-small-top"
                v-if="!isLoading('show')">
                <router-link
                    class="ap-button ap-button-outline-warning ap-button-small ap-button-full-rounded ap-margin-xsmall-right"
                    :to="`/documents/${slugCode}/edit`">
                    EDIT
                </router-link>
                <ap-button
                    :color="'primary'"
                    :size="'small'"
                    :outline="true"
                    :rounded="true"
                    @click="openModal('download')">
                    DOWNLOAD
                </ap-button>
                <ap-button
                    :color="'danger'"
                    :size="'small'"
                    :outline="true"
                    :rounded="true"
                    @click="openModal('delete')">
                    DELETE
                </ap-button>

                <div class="ap-margin-small-top">
                    <ap-button
                        :color="'primary'"
                        :size="'small'"
                        :outline="true"
                        :rounded="true"
                        @click="openModal('manageDocument')">
                        GENERATE DOCUMENT
                    </ap-button>
                </div>
            </div>
        </div>

    </div>
</template>

<script>
import { mapGetters } from 'vuex';

export default
{
    computed:
    {
        ...mapGetters({
            document: 'appDocument/selected',
            isLoading: 'appDocument/isLoading',
        }),

        constituent()
        {
            return this.document.constituent;
        },

        template()
        {
            return this.document.template;
        },

        constituentName()
        {
            if (this.document.constituent_type.id == 2)
            {
                return `${this.constituent.last_name}, ${this.constituent.first_name} ${this.constituent.middle_name ? this.constituent.middle_name : ''}`;
            }
            else if (this.document.constituent_type.id == 3)
            {
                return `${this.constituent.owner_name}`;
            }
            else if (this.document.constituent_type.id == 4)
            {
                return `${this.constituent.owner_name}`;
            }
            else
            {
                return this.document.constituent_type.name;
            }
        },

        constituentPhoto()
        {
            if (this.document.constituent_type.id == 2)
            {
                return `${this.constituent.photo}`;
            }
            else if (this.document.constituent_type.id == 3)
            {
                return `${this.constituent.owner_photo}`;
            }
            else if (this.document.constituent_type.id == 4)
            {
                return `${this.constituent.owner_photo}`;
            }
            else
            {
                return '';
            }
        },

        slugCode()
        {
            return this.document.slug
                ? this.document.slug.code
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
