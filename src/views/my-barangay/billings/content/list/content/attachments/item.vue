<template>
    <li>
        <ap-grid>
            <div class="ap-width-expand">

                <ap-grid :gutter="'small'">
                    <div>
                        <ap-avatar
                            :shape="'square'"
                            :label="item.name[0]"
                            :src="item.path.thumbnail"/>
                    </div>
                    <div class="ap-width-expand">
                        <h5 class="ap-margin-remove">
                            {{item.name}}
                        </h5>
                        <p>
                            <span v-if="item.description">
                                {{item.description}}
                            </span>
                            <span class="ap-text-italic" v-else>
                                No description
                            </span>
                        </p>
                    </div>
                </ap-grid>
            </div>
            <div class="ap-text-right">
                <ap-button
                    :size="'small'"
                    :color="'primary'"
                    :outline="true"
                    @click="openModal('viewAttachment')">
                    VIEW
                </ap-button>
                <ap-button
                    v-if="$parent.item.status.id == 1"
                    :size="'small'"
                    :color="'danger'"
                    :outline="true"
                    @click="openModal('deleteAttachment')">
                    DELETE
                </ap-button>
            </div>
        </ap-grid>
        
        <div class="ap-text-right">
            <small class="ap-text-italic">
                Created <ap-moment :datetime="item.created_at" />
            </small>
        </div>
    </li>
</template>

<script>
import { mapActions, mapGetters } from 'vuex';

import { Text } from '@/utils';

export default
{
    props:
    {
        item: Object,
    },

    methods:
    {
        ...mapActions({
            select: 'myBarangayBillingAttachment/select'
        }),

        openModal(name)
        {
            this.select(this.item);

            this.$parent.openModal(name);
        },
    },
};
</script>