<template>
    <li :class="{ 'ap-opacity': !item.show_certificate }">
        <ap-grid :gutter="'small'">
            <div class="ap-width-fit-content">
                <ap-avatar
                    :shape="'circle'"
                    :size="'small'"
                    :src="item.photo"
                    :label="item.name[0]" />

            </div>
            <div class="ap-width-expand">
                <p class="ap-text-bold ap-margin-remove">
                    {{item.name.toUpperCase()}}
                </p>
                <small>
                    {{item.position.name}}
                </small>
                
            </div>
        </ap-grid>

        <div class="ap-margin-xsmall-top">
            <a class="ap-link-reset ap-point ap-text-primary"
                @click="showOption = !showOption">
                <small>
                    {{showOption ? 'HIDE':'SHOW'}} SETTINGS
                    <i class="lni lni-chevron-right" v-show="!showOption"></i>
                    <i class="lni lni-chevron-down" v-show="showOption"></i>
                </small>
            </a>
        </div>

        <div v-if="showOption">
            <div class="ap-margin-small-top">
                <label class="vh-margin-xsmall-right"
                    :for="`${$vnode.key}-show-certificate`">
                    <input
                        class="ap-checkbox ap-margin-small-right"
                        type="checkbox"
                        :id="`${$vnode.key}-show-certificate`"
                        :true-value="1"
                        :false-value="0"
                        v-model="item.show_certificate" />
                    SHOW IN CERTIFICATE
                </label>
            </div>
            <div class="ap-margin-xsmall-top">
                <label class="vh-margin-xsmall-right"
                    :for="`${$vnode.key}-show-certificate-photo`">
                    <input
                        class="ap-checkbox ap-margin-small-right"
                        type="checkbox"
                        :id="`${$vnode.key}-show-certificate-photo`"
                        :true-value="1"
                        :false-value="0"
                        v-model="item.show_certificate_photo" />
                    SHOW PHOTO
                </label>
            </div>
            <div class="ap-margin-xsmall-top">
                <label class="vh-margin-xsmall-right"
                    :for="`${$vnode.key}-show-certificate-position`">
                    <input
                        class="ap-checkbox ap-margin-small-right"
                        type="checkbox"
                        :id="`${$vnode.key}-show-certificate-position`"
                        :true-value="1"
                        :false-value="0"
                        v-model="item.show_certificate_position" />
                    SHOW POSITION
                </label>
            </div>
            <div class="ap-margin-xsmall-top">
                <label class="vh-margin-xsmall-right"
                    :for="`${$vnode.key}-show-certificate-committees`">
                    <input
                        class="ap-checkbox ap-margin-small-right"
                        type="checkbox"
                        :id="`${$vnode.key}-show-certificate-committees`"
                        :true-value="1"
                        :false-value="0"
                        v-model="item.show_certificate_committees" />
                    SHOW COMMITTEES
                </label>
            </div>
        </div>

    </li>
</template>

<script>

export default
{
    props:
    {
        item: Object
    },

    data()
    {
        return {
            showOption: false,
        };
    },
}
</script>

<style scoped>
    .ap-opacity {
        opacity: 0.5
    }
</style>