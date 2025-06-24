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
                {{caseTemplate.name}}
            </h5>
            <ap-placeholder
                :size="'medium'"
                v-else />

            <p class="ap-text-bold ap-margin-remove"
                v-if="!isLoading('show')">
                {{caseTemplate.case_level}}
            </p>
            <ap-placeholder
                :size="'small'"
                v-else />

            <div class="ap-margin-small-top"
                v-if="!isLoading('show')">
                <span class="badge bg-primary ap-margin-xsmall-right"
                    style="font-size: 12px;">
                    BRGY {{caseTemplate.barangay.barangay.name}}
                </span>
            </div>

            <div class="ap-margin-xsmall-top"
                v-if="!isLoading('show')">
                <span class="badge bg-secondary">
                    {{caseTemplate.barangay.city.name}}, {{caseTemplate.barangay.province.name}}
                </span>
            </div>

            <hr>

            <div class="ap-margin-small-top"
                v-if="!isLoading('show')">
                <router-link
                    data-tooltip="Update"
                    class="ap-button ap-button-outline-warning ap-button-small ap-button-full-rounded ap-margin-xsmall-right"
                    :to="`/administration/case-templates/${slugCode}/edit`">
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
            caseTemplate: 'adminCaseTemplate/selected',
            isLoading: 'adminCaseTemplate/isLoading',
        }),

        statusClass()
        {
            return this.caseTemplate.enabled
                ? 'bg-success'
                : 'bg-warning';
        },

        statusName()
        {
            return this.caseTemplate.enabled
                ? 'ACTIVE'
                : 'DISABLED';
        },

        slugCode()
        {
            return this.caseTemplate.slug
                ? this.caseTemplate.slug.code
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
