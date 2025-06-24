<template>
    <li>
        <ap-grid :gutter="'small'">
            <div class="ap-width-expand@m">
                <router-link
                    :to="`/administration/document-types/${slugCode}`">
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
                <div>
                    <div class="badge bg-primary">
                        {{item.constituent_type.name}}
                    </div>
                </div>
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
                ? 'ENABLED'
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
            select: 'adminDocumentType/select',
        }),

        openModal(name)
        {
            this.select(this.item);

            this.$parent.toggleModal(name, true);
        },
    },
};
</script>
