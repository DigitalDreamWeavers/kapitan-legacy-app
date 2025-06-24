<template>
    <li>
        <ap-grid
            :gutter="'small'">
            <div class="ap-width-expand@m">
                <router-link
                    :to="`/barangay/templates/${slugCode}`">
                    <h5 class="ap-margin-small">
                        <i class="bx bx-file ap-margin-xsmall-right"></i>
                        {{item.name}}
                    </h5>
                </router-link>
                <small class="ap-text-italic">
                    {{item.description?item.description:'No description'}}
                </small>
                
            </div>
            <div class="ap-text-right@m">
                <div class="ap-margin-xsmall-top">
                    <div class="badge bg-primary">
                        {{item.constituent_type.name}}
                    </div>
                </div>

                <div class="ap-margin-top">
                    <small class="ap-text-italic">
                        Created <ap-moment :datetime="item.created_at" />
                    </small>
                </div>
            </div>
        </ap-grid>

        <div class="ap-text-right ap-margin-top">
            <router-link
                v-permit:update="'my-barangay-document-templates'"
                :data-tooltip="'Update'"
                :to="`/barangay/templates/${slugCode}/edit`"
                class="ap-button ap-button-small ap-button-outline-warning ap-button-full-rounded">
                EDIT
            </router-link>
            <ap-button
                v-permit:destroy="'my-barangay-document-templates'"
                :data-tooltip="'Delete'"
                :color="'danger'"
                :size="'small'"
                :outline="true"
                :rounded="true"
                @click="openModal('delete')">
                DELETE
            </ap-button>
        </div>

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
            select: 'myBarangayTemplate/select',
        }),

        openModal(name)
        {
            this.select(this.item);

            this.$parent.toggleModal(name, true);
        },
    },
};
</script>
