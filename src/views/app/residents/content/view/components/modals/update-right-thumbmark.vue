<template>
    <ap-modal
        :isOpen.sync="$parent.$data.updateRightThumbmarkModal"
        :isCenter="true">

        <ap-modal-body>
            <ap-modal-title>
                UPDATE RIGHT THUMBMARK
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
                        <i class="bx bx-info-circle ap-text-primary ap-margin-xsmall-right"></i> Put the <span class="ap-text-bold ap-text-italic">LEFT THUMB</span> to the scanner accordingly.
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
                        v-if="!isLoading('update')"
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
                        :rounded="true"
                        :loading="isLoading('update')">
                        Submit
                    </ap-button>
                </div>
            </div>
        </ap-modal-body>
    </ap-modal>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import { Form, Toast } from '@/utils';

export default
{
    data()
    {
        return {

            form:
            {
                left_thumbmark: '',
            }
        };
    },

    computed:
    {
        ...mapGetters({
            resident: 'appResident/selected',
            isLoading: 'appResident/isLoading',
        }),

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
        ...mapActions({
            update: 'appResident/update',
        }),

        async submit()
        {
            this.errors = {};

            if (!this.renderedImage)
            {
                Toast.error({
                    message: 'Scanned not yet completed. Please retry.',
                });
            }

            const response = await this.update({
                url: `/resident/${this.$route.params.code}/thumbmark/right`,
                form: {
                    thumbmark: this.renderedImage
                },
            });

            if (response.status === 200)
            {
                this.reader.clearAcquiredImage();

                this.closeModal();

                Toast.success({
                    message: 'Thumbmark has been updated.'
                });
            }
            else if (response.status == 422)
            {
                this.errors = response.data.errors;

                Toast.error({
                    message: 'Form validation. Please double check your form.',
                });
            }
            else if (response.status === 403)
            {
                let message = 'Sorry, you cannot perform this action.';

                Toast.error({
                    message: response.data.error.description
                        ? response.data.error.description
                        : message,
                });
            }
            else if (response.status === 404)
            {
                let message = 'Data not found. Please try again.';

                Toast.error({
                    message: response.data.error.description
                        ? response.data.error.description
                        : message,
                });
            }
            else
            {
                let message = 'Something went wrong. Please try again.';

                Toast.error({
                    message: response.data.error.description
                        ? response.data.error.description
                        : message,
                });
            }
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },

        closeModal()
        {
            this.$parent.toggleModal('updateRightThumbmark', false);
        },
    },
};
</script>
