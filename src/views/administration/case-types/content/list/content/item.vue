<template>
    <li>
        <ap-grid :gutter="'small'">
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <router-link
                    :to="`/administration/case-types/${slugCode}`">
                    <h5 class="ap-margin-small">
                        <i class="bx bx-file ap-margin-xsmall-right"></i>
                        {{item.name}}
                    </h5>
                </router-link>
                <small class="ap-text-italic">
                    {{item.description?item.description:'No description'}}
                </small>

                <div class="ap-margin-xsmall-top">
                    <a class="ap-link-reset ap-point"
                        @click="openModal('updateStatus')">
                        <div class="badge"
                            :class="statusClass">
                            {{statusName}}
                        </div>
                    </a>
                </div>
            </div>
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <small class="ap-text-bold">
                    CASE LEVEL
                </small>

                <h5 class="ap-margin-small-top">
                    {{item.case_level}}
                </h5>
            </div>
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l ap-text-right@m">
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
        </ap-grid>
        
    </li>
</template>

<script>
import { mapActions } from 'vuex';
export default
{
    props:
    {
        item: Object,
    },

    computed:
    {
        statusClass()
        {
            return this.item.enabled
                ? 'bg-success'
                : 'bg-warning';
        },

        statusName()
        {
            return this.item.enabled
                ? 'ACTIVE'
                : 'DISABLED';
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
            select: 'adminCaseType/select',
        }),

        openModal(name)
        {
            this.select(this.item);

            this.$parent.toggleModal(name, true);
        },
    },
};
</script>
