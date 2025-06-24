<template>
    <div class="message-content ap-point"
        @click="show = !show">
        <div class="name"
            v-if="!$vnode.key">
            <small v-if="!isAccessUser">
                {{fullName}}
            </small>
        </div>

        <div class="content">
            <span style="white-space: pre-line">{{item.message}}</span>
        </div>

        <div class="ap-margin-small-top ap-margin-remove-bottom ap-text-right ap-text-success"
            :class="nameClass"
            v-if="!show && item.read_at">
                <i class="fas fa-check-circle"></i>
        </div>

        <div class="ap-margin-small-top ap-margin-remove-bottom ap-text-right"
            :class="nameClass"
            v-if="show">
            <span>
                Sent &middot;
                <ap-moment :datetime="item.created_at" />
            </span>
            <span v-if="item.read_at">
                |
                Seen &middot;
                <ap-moment :datetime="item.read_at" />
            </span>
            
        </div>
    </div>
</template>

<script>
import { mapGetters } from 'vuex';

import { Text, Dater } from '@/utils';

export default
{
    props:
    {
        item: Object,
    },

    data()
    {
        return {
            show: false,
        };
    },

    computed:
    {
        ...mapGetters({
            accessUser: 'auth/accessUser',
        }),

        sender()
        {
            return this.item.sender;
        },

        fullName()
        {
            return `${this.sender.first_name} ${this.sender.last_name}`;
        },

        isAccessUser()
        {
            return this.sender.slug.code === this.accessUser.slug.code;
        },

        nameClass()
        {
            return {
                'name-white': this.isAccessUser,
                'name-black': !this.isAccessUser
            }
        }
    },
};
</script>

<style scoped>
    .name-white span {
        font-size: 9px;
        color: white;
    }

    .name-black span {
        font-size: 9px;
        color : black;
    }
</style>
