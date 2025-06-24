<template>
    <div class="ap-width-1-1@s ap-width-1-4@m ap-width-1-4@l">

        <div class="ap-card ap-card-body ap-padding-small ap-card-default">

            <div class="ap-text-center">
                <div v-if="fileType == 'image'">
                    <ap-avatar
                        :shape="'square'"
                        :label="'File'"
                        :size="'xxlarge'"
                        :src="this.item.path" />
                </div>
                <div v-else>
                    <div class="ap-avatar ap-avatar-xxlarge">
                        <div class="ap-avatar-content">
                            {{fileType.toUpperCase()}}
                        </div>
                    </div>
                </div>
                
                <p class="ap-text-bold ap-margin-remove">
                    {{item.name}}
                </p>
                <small>
                    <span v-if="item.description">
                        {{item.description}}
                    </span>
                    <span v-else
                        class="ap-text-italic">
                        No description
                    </span>
                </small>

                <hr>

                <ap-button
                    :size="'small'"
                    :color="'primary'"
                    :outline="true"
                    @click="download()">
                    <i class="lni lni-download"></i>
                </ap-button>

                <ap-button
                    :size="'small'"
                    :color="'warning'"
                    :outline="true"
                    @click="openModal('update')">
                    <i class="lni lni-pencil"></i>
                </ap-button>

                <ap-button
                    :size="'small'"
                    :color="'danger'"
                    :outline="true"
                    @click="openModal('delete')">
                    <i class="lni lni-trash"></i>
                </ap-button>
            </div>
            
        </div>

    </div>
</template>

<script>
import { mapActions } from 'vuex';

import { ImageHandler } from '@/utils';

export default
{
    props:
    {
        item: Object,
    },

    computed:
    {
        fileType()
        {
            return ImageHandler.fileType(this.item.type);
        },

        createdBy()
        {
            return this.item.created_by.full_name;
        },
    },

    methods:
    {
        ...mapActions({
            select: 'appEstablishmentAttachment/select',
        }),

        download()
        {
            window.open(this.item.path, '_blank');
        },

        openModal(name)
        {
            this.select(this.item);

            this.$parent.toggleModal(name, true);
        },
    },
};
</script>
