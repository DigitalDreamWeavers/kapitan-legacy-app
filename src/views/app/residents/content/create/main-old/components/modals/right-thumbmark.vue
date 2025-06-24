<template>
    <ap-modal
        :isOpen.sync="$parent.$data.rightThumbmarkModal"
        :isCenter="true">

        <ap-modal-body>
            <ap-modal-title>
                SCAN RIGHT THUMBMARK
            </ap-modal-title>

            <hr class="ap-margin-small-top">

            <div class="ap-margin-top">
                
                <ap-grid :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            DEVICE STATUS:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-text-italic ap-text-bold">
                            <span v-if="isDeviceConnected">
                                <i class="bx bx-check-circle ap-text-success"></i>
                                CONNECTED
                            </span>
                            <span v-else>
                                NOT CONNECTED
                            </span>
                        </p>
                    </div>
                </ap-grid>

                <div class="ap-margin-top ap-text-center">
                    <small>
                        <i class="bx bx-info-circle ap-text-primary ap-margin-xsmall-right"></i> Put the <span class="ap-text-bold ap-text-italic">RIGHT THUMB</span> to the scanner accordingly.
                    </small>
                    <div class="ap-margin-top">
                        <ap-avatar
                            :shape="'default'"
                            :size="'xxlarge'"
                            :label="'N/A'"
                            :src="renderedImage" />
                    </div>
                    <div class="ap-margin-top">
                        <small>
                            <i class="bx bx-info-circle ap-text-primary ap-margin-xsmall-right"></i> Scan until you get a valid and clear thumb mark.
                        </small>
                    </div>
                    <div>
                        <small>
                            <i class="bx bx-info-circle ap-text-primary ap-margin-xsmall-right"></i> Once done, click the <span class="ap-text-bol ap-text-italic">SUBMIT</span> button to save.
                        </small>
                    </div>
                </div>

                <div class="ap-margin ap-text-right">
                    <ap-button
                        type="button"
                        class="ap-margin-small-right"
                        :rounded="true"
                        @click="closeModal()">
                        Cancel
                    </ap-button>
                    <ap-button
                        type="button"
                        @click="submit()"
                        :color="'primary'"
                        :rounded="true">
                        Submit
                    </ap-button>
                </div>
            </div>
        </ap-modal-body>
    </ap-modal>
</template>

<script>
import { mapGetters } from 'vuex';

import { Form, Toast } from '@/utils';

export default
{
    data()
    {
        return {

            image: '',
        };
    },

    computed:
    {
        ...mapGetters({
            resident: 'appResident/selected',
            isLoading: 'appResident/isLoading',
        }),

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

        reader()
        {
            return this.$parent.$data.reader;
        },

        renderedImage()
        {
            return this.reader.acquiredImage;
        },

        isDeviceConnected()
        {
            return this.reader.api.connected;
        },
    },

    methods:
    {
        async submit()
        {
            this.errors = {};

            if (!this.renderedImage)
            {
                Toast.error({
                    message: 'Scanned not yet completed. Please retry again.',
                });

                return false;
            }
            
            this.form.right_thumbmark = this.renderedImage;

            this.reader.clearAcquiredImage();

            this.closeModal();
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },

        closeModal()
        {
            this.$parent.toggleModal('rightThumbmark', false);
        },
    },
};
</script>
