<template>
    <li>
        <ap-grid
            :gutter="'small'">
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <router-link
                    :to="`/administration/case-templates/${slugCode}`">
                    <h5 class="ap-margin-small">
                        <i class="bx bx-file ap-margin-xsmall-right"></i>
                        {{item.name}}
                    </h5>
                </router-link>
                <small class="ap-text-italic">
                    {{item.description?item.description:'No description'}}
                </small>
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
                <div>
                    <div class="badge bg-secondary">
                        <small>
                            {{item.barangay.city.name}}, {{item.barangay.province.name}}
                        </small>
                    </div>
                </div>
                <div class="ap-margin-small-top">
                    <div class="badge bg-primary">
                        <span style="font-size: 12px;">
                            {{item.barangay.barangay.name}}
                        </span>
                    </div>
                </div>
            </div>
        </ap-grid>

        <ap-grid :gutter="'small'">
            <div class="ap-width-expand@m">
                <small class="ap-text-italic">
                    Created <ap-moment :datetime="item.created_at" />
                </small>
            </div>
            <div class="ap-text-right@m">
                <router-link
                    :data-tooltip="'Update'"
                    :to="`/administration/case-templates/${slugCode}/edit`"
                    class="ap-button ap-button-small ap-button-outline-warning ap-button-full-rounded">
                    EDIT
                </router-link>
                <ap-button
                    :data-tooltip="'Delete'"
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
            select: 'adminCaseTemplate/select',
        }),

        openModal(name)
        {
            this.select(this.item);

            this.$parent.toggleModal(name, true);
        },
    },
};
</script>
