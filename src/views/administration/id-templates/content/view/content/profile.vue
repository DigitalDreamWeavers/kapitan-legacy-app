<template>
    <div class="card card-body ap-padding">
        <div class="ap-text-center">
            <div class="ap-avatar ap-avatar-xlarge">
                <div class="ap-avatar-content">
                    <div>
                        <span class="ap-avatar-label">
                            <i class="bx bx-id-card"></i>
                        </span>
                    </div>
                </div>
            </div>

            <h5 class="ap-margin-small-top"
                v-if="!isLoading('show')">
                {{idTemplate.name}}
            </h5>
            <ap-placeholder
                :size="'medium'"
                v-else />

            <p class="ap-text-italic ap-margin-remove"
                v-if="!isLoading('show')">
                {{idTemplate.description?idTemplate.description:'No description'}}
            </p>
            <ap-placeholder
                :size="'small'"
                v-else />

            <div class="ap-margin-small-top"
                v-if="!isLoading('show')">
                <span class="badge bg-primary ap-margin-xsmall-right"
                    style="font-size: 12px;">
                    BRGY {{idTemplate.barangay.barangay.name}}
                </span>
            </div>

            <div class="ap-margin-xsmall-top"
                v-if="!isLoading('show')">
                <span class="badge bg-secondary">
                    {{idTemplate.barangay.city.name}}, {{idTemplate.barangay.province.name}}
                </span>
            </div>

            <div class="ap-margin-xsmall-top"
                v-if="!isLoading('show')">
                <span class="badge bg-light" style="color: #6c757d;">
                    {{ idTemplate.registered_domain.name }}
                </span>
            </div>

            <hr>

            <div class="ap-margin-small-top"
                v-if="!isLoading('show')">
                <router-link
                    data-tooltip="Update"
                    class="ap-button ap-button-outline-warning ap-button-small ap-button-full-rounded ap-margin-xsmall-right"
                    :to="`/administration/id-templates/${slugCode}/edit`">
                    EDIT
                </router-link>
                <ap-button
                    data-tooltip="Delete Account"
                    class=""
                    :color="'danger'"
                    :size="'small'"
                    :outline="true"
                    :rounded="true"
                    @click="openModal('delete')">
                    DELETE
                </ap-button>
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
            idTemplate: 'adminIDTemplate/selected',
            isLoading: 'adminIDTemplate/isLoading',
        }),

        slugCode()
        {
            return this.idTemplate.slug
                ? this.idTemplate.slug.code
                : 'DELETED'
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
