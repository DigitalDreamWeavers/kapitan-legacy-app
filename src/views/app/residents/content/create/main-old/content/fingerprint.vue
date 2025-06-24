<template>
    <div class="ap-margin-top">
        <p class="ap-text-bold ap-text-primary">
            THUMBMARKS
        </p>

        <hr>

        <div class="ap-padding" style="background: #ececec">
            <ap-grid :gutter="'small'">
                <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                    
                    <div class="ap-text-center">
                        <ap-button
                            type="button"
                            :color="'primary'"
                            @click="openModal('leftThumbmark')">
                            SCAN LEFT THUMBMARK
                        </ap-button>

                        <div class="ap-margin-top">
                            <ap-avatar
                                v-if="form.left_thumbmark"
                                :shape="'default'"
                                :size="'xxlarge'"
                                :label="'LEFT'"
                                :src="form.left_thumbmark" />

                            <div v-else>
                                <div class="ap-avatar ap-avatar-default ap-avatar-xlarge">
                                    <div class="ap-avatar-content">
                                        <i class="bx bx-scan ap-text-primary" style="font-size: 50px;"></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                    </div>
                </div>
                <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                    
                    <div class="ap-text-center">
                        <ap-button
                            type="button"
                            :color="'primary'"
                            @click="openModal('rightThumbmark')">
                            SCAN RIGHT THUMBMARK
                        </ap-button>

                        <div class="ap-margin-top">
                            <ap-avatar
                                v-if="form.right_thumbmark"
                                :shape="'default'"
                                :size="'xxlarge'"
                                :label="'RIGHT'"
                                :src="form.right_thumbmark" />
                            <div v-else>
                                <div class="ap-avatar ap-avatar-default ap-avatar-xlarge">
                                    <div class="ap-avatar-content">
                                        <i class="bx bx-scan ap-text-primary" style="font-size: 50px;"></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                    </div>
                </div>
            </ap-grid>
        </div>
    </div>
</template>

<script>
import { FingerPrintAPI } from '@/utils/fingerprint';

export default
{
    computed:
    {
        errors:
        {
            get()
            {
                return this.$parent.$data.errors;
            },

            set(value)
            {
                this.$parent.$data.errors = value;
            },
        },

        form()
        {
            return this.$parent.$data.form;
        },
    },


    methods:
    {
        openModal(name)
        {
            this.$parent.toggleModal(name, true);
        },
    }
}
</script>