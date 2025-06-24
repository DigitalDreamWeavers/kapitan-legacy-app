<template>
    <ap-modal
        :isOpen.sync="$parent.$data.createAttachmentModal"
        :isCenter="true">

        <ap-modal-body>
            <ap-modal-title>
                Create Attachment
            </ap-modal-title>

            <hr class="ap-margin-small-top">

            <form class="ap-form-stacked"
                @submit.prevent="submit()">

                <fieldset class="ap-fieldset">
                    <div class="ap-text-center">
                        <p class="ap-text-bold ap-text-underline ap-margin-remove-bottom">
                            BILLING NO.
                        </p>

                        <h4 class="ap-margin-remove-top">
                            {{billing.invoice_no}}
                        </h4>
                    </div>

                    <div class="ap-margin-top">
                        
                        <ap-input
                            type="text"
                            :required="true"
                            :readonly="isLoading('store')"
                            :label="'* Name of Attachment'"
                            :placeholder="'ex. RECEIPT/CHEQUE'"
                            v-model="form.name"
                            :error="hasError('name') ? errors.name[0] : ''"/>

                        <ap-input
                            type="text"
                            :readonly="isLoading('store')"
                            :label="'Description'"
                            :placeholder="'ex. RECEIPT/CHEQUE ATTACHMENT'"
                            v-model="form.description"
                            :error="hasError('description') ? errors.description[0] : ''"/>

                        <div class="ap-margin-top">
                            <label class="ap-form-label ap-text-bold"
                                :class="{ 'ap-text-danger': hasError('file') }">
                                * File
                            </label>
                            <div class="ap-upload-area">
                                <div class="ap-margin-top"
                                    v-if="form.file">
                                    <ap-avatar
                                        :size="'large'"
                                        :label="'File'"
                                        :shape="'square'"
                                        :src="fileDisplay" />

                                    <p class="ap-margin-small-top">
                                        {{fileName}}
                                    </p>
                                </div>

                                <div class="ap-margin-top"
                                    v-else>
                                    <i class="lni lni-image" style="font-size: 50px;"></i>
                                </div>
                                
                                <hr>

                                <div class="ap-margin-top ap-margin-bottom">
                                    <label class="ap-upload-label-button" for="upload-file">Select a file</label>
                                    <input class="ap-display-none" id="upload-file" type="file" accept="image/**" @change="onFileChange">
                                    <ap-input
                                        class="ap-display-none"
                                        type="file"
                                        accept="image/**" />
                                </div>
                            </div>

                            <small class="ap-text-bold vh-text-danger"
                                v-if="hasError('file')">
                                {{errors.file[0]}}
                            </small>
                        </div>
                    </div>
                </fieldset>

                <div class="ap-margin ap-text-right">
                    <ap-button
                        v-if="!isLoading('store')"
                        type="button"
                        class="ap-margin-small-right"
                        :rounded="true"
                        @click="closeModal()">
                        Cancel
                    </ap-button>
                    <ap-button
                        type="submit"
                        :color="'primary'"
                        :rounded="true"
                        :loading="isLoading('store')">
                        Submit
                    </ap-button>
                </div>
            </form>
        </ap-modal-body>
    </ap-modal>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import { Form, Toast, ImageHandler } from '@/utils';

export default
{
    data()
    {
        return {
            errors: {},

            form:
            {
                attachment_type: 2,
                name: '',
                description: '',
                file: ''
            },

            fileName: '',
            fileDisplay: '',
        };
    },

    created()
    {
        this.initialize();
    },

    computed:
    {
        ...mapGetters({
            billing: 'myBarangayBilling/selected',
            isLoading: 'myBarangayBillingAttachment/isLoading',
        }),
    },

    methods:
    {
        ...mapActions({
            store: 'myBarangayBillingAttachment/store',
        }),

        async submit()
        {
            this.errors = {};
            
            const response = await this.store({
                url: `/my-barangay/billing/${this.billing.slug.code}/attachment`,
                form: Form.toData(this.form),
            });

            if (response.status === 201)
            {
                this.initialize();

                this.closeModal();

                Toast.success({
                    message: 'Attachment has been created.'
                });
            }
            else if (response.status === 422)
            {
                this.errors = response.data.errors;

                Toast.error({
                    message: 'Kindly double check your form.',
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

        onFileChange(e)
        {
            this.errors = {};
            
            const files = e.target.files || e.dataTransfer.files;

            ImageHandler.readFile(files[0], (response) =>
            {
                this.fileDisplay = response;
                this.fileName = files[0].name;
            });

            ImageHandler.compressFile(files[0], (response) =>
            {
                this.form.file = response;
            });
        },

        initialize()
        {
            this.form.attachment_type = 2;
            this.form.name = 'RECEIPT/CHEQUE PAYMENT';
            this.form.description = 'RECEIPT/CHEQUE PAYMENT';
            this.form.file = '';
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },

        closeModal()
        {
            this.$parent.toggleModal('createAttachment', false);
        },
    },
};
</script>
