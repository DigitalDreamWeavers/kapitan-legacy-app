<template>
    <div class="ap-margin-top">
        <ap-grid :gutter="'small'">
            <div class="ap-width-fit-content">
                <ap-grid :gutter="'small'">
                    <ap-placeholder
                        class="ap-placeholder-image-circle"
                        :size="'small'"
                        :type="'image'"
                        :height="'48px'"
                        :width="'48px'" />
                </ap-grid>
            </div>
            <div class="ap-width-expand">
                <ap-placeholder
                    :size="'medium'" />
                <ap-placeholder
                    class="ap-margin-small-top"
                    :size="'small'"
                    :width="'80%'" />
            </div>
        </ap-grid>
    </div>

</template>

<script>
export default {
    name: 'Placeholder',
}
</script>