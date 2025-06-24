<template>
    <div class="card card-body ap-padding">
        <div class="ap-text-center">
            <div class="ap-avatar ap-avatar-xlarge">
                <div class="ap-avatar-content">
                    <div>
                        <span class="ap-avatar-label">
                            <i class="bx bx-file"></i>
                        </span>
                    </div>
                </div>
            </div>

            <h5 class="ap-margin-small-top"
                v-if="!isLoading('show')">
                {{caseType.name}}
            </h5>
            <ap-placeholder
                :size="'medium'"
                v-else />

            <p class="ap-text-bold ap-margin-remove"
                v-if="!isLoading('show')">
                {{caseType.case_level}}
            </p>
            <ap-placeholder
                :size="'small'"
                v-else />

            <div class="ap-margin-small-top"
                v-if="!isLoading('show')">
                <a class="ap-link-reset ap-point"
                    @click="openModal('updateStatus')">
                    <div class="badge"
                        :class="statusClass">
                        {{statusName}}
                    </div>
                </a>
            </div>
            <ap-placeholder
                :size="'small'"
                v-else />

            <hr>

            <div class="ap-margin-small-top"
                v-if="!isLoading('show')">
                <router-link
                    data-tooltip="Update"
                    class="ap-button ap-button-outline-warning ap-button-small ap-button-full-rounded ap-margin-xsmall-right"
                    :to="`/administration/case-types/${slugCode}/edit`">
                    EDIT
                </router-link>
                <ap-button
                    data-tooltip="Delete"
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
            caseType: 'adminCaseType/selected',
            isLoading: 'adminCaseType/isLoading',
        }),

        statusClass()
        {
            return this.caseType.enabled
                ? 'bg-success'
                : 'bg-warning';
        },

        statusName()
        {
            return this.caseType.enabled
                ? 'ACTIVE'
                : 'DISABLED';
        },

        slugCode()
        {
            return this.caseType.slug
                ? this.caseType.slug.code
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
