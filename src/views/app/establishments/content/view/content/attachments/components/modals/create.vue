<template>
    <ap-modal
        :isOpen.sync="$parent.$data.createModal"
        :isCenter="true">

        <ap-modal-body>
            <ap-modal-title>
                Upload Attachment
            </ap-modal-title>

            <hr class="ap-margin-small-top">

            <div class="ap-margin-top">
                <form class="ap-form-stacked"
                    @submit.prevent="submit()">
                    <fieldset class="ap-fieldset">
                        <ap-input
                            type="text"
                            :readonly="isLoading('store')"
                            :label="'* Name of Attachment'"
                            :placeholder="'ex. BUSINESS PERMIT'"
                            :required="true"
                            v-model="form.name"
                            :error="hasError('name') ? errors.name[0] : ''"/>

                        <ap-input
                            type="text"
                            :readonly="isLoading('store')"
                            :label="'Description'"
                            :placeholder="'ex. BUSINESS PERMIT'"
                            v-model="form.description"
                            :error="hasError('description') ? errors.description[0] : ''"/>

                        <div class="ap-margin-top">
                            <label class="ap-form-label ap-text-bold"
                                :class="{ 'ap-text-danger': hasError('file') }">
                                Attachment File
                            </label>
                            <div class="ap-upload-area">
                                <div class="ap-margin-top"
                                    v-if="form.file">
                                    <div v-if="fileType == 'image'">
                                        <ap-avatar
                                            :shape="'square'"
                                            :size="'large'"
                                            :label="'File'"
                                            :src="imageDisplay" />
                                    </div>
                                    <div v-else>
                                        <div class="ap-avatar ap-avatar-large">
                                            <div class="ap-avatar-content">
                                                {{fileType.toUpperCase()}}
                                            </div>
                                        </div>
                                    </div>

                                    <p class="ap-margin-small-top">
                                        {{fileName}}
                                    </p>
                                </div>

                                <div class="ap-margin-top"
                                    v-else>
                                    <i class="lni lni-cloud-upload" style="font-size: 50px;"></i>
                                </div>
                                
                                <hr>

                                <div class="ap-margin-top ap-margin-bottom">
                                    <label class="ap-upload-label-button" for="upload-file">Select a file</label>
                                    <input class="ap-display-none" id="upload-file" type="file" @change="onFileChange">
                                    <ap-input
                                        class="ap-display-none"
                                        type="file" />
                                </div>
                            </div>

                            <small class="ap-text-bold ap-text-danger"
                                v-if="hasError('file')">
                                {{errors.file[0]}}
                            </small>
                        </div>

                    </fieldset>

                    <div class="ap-margin ap-text-right">
                        <ap-button
                            v-if="!isLoading('store')"
                            type="button"
                            :color="'default'"
                            @click="closeModal()">
                            Cancel
                        </ap-button>

                        <ap-button
                            type="submit"
                            :color="'primary'"
                            :loading="isLoading('store')">
                            Submit
                        </ap-button>
                    </div>
                </form>
            </div>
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
                name: '',
                description: '',
                file: ''
            },

            fileType: '',
            fileName: '',

            imageDisplay: '',

        };
    },

    computed:
    {
        ...mapGetters({
            establishment: 'appEstablishment/selected',
            isLoading: 'appEstablishmentAttachment/isLoading',
        }),
    },

    methods:
    {
        ...mapActions({
            store: 'appEstablishmentAttachment/store',
        }),

        async submit()
        {
            this.errors = {};
            
            const response = await this.store({
                url: `/establishment/${this.$route.params.code}/attachment`,
                form: Form.toData(this.form),
            });

            if (response.status === 201)
            {
                this.closeModal();

                Toast.success({
                    message: 'Attachment has been uploaded.'
                });

                this.initialize();

                this.closeModal();
            }
            else if (response.status === 422)
            {
                this.errors = response.data.errors;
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

            if ([
                'image/jpeg',
                'image/png',
                'application/pdf',
                'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                'application/vnd.ms-excel',
                'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                'application/vnd.ms-word',
                'application/vnd.openxmlformats-officedocument.presentationml.presentation',
                'application/vnd.ms-powerpoint',
            ].includes(files[0].type))
            {
                this.form.file = files[0];

                const fileType = ImageHandler.fileType(files[0].type);

                this.fileType = fileType;
                this.fileName = files[0].name;

                if (fileType == 'image')
                {
                    ImageHandler.readFile(files[0], (response) =>
                    {
                        this.imageDisplay = response;
                        this.fileName = files[0].name;
                    });

                    ImageHandler.compressFile(files[0], (response) =>
                    {
                        this.form.file = response;
                    });
                }
            }
            else
            {
                this.errors.file = ['File accepts JPEG / PNG / WORD / EXCEL / PDF file format only.'];
            }

            
        },

        initialize()
        {
            this.form.name = '';
            this.form.description = '';
            this.form.file = '';

            this.fileType = '';
            this.fileName = '';

            this.imageDisplay = '';
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },

        closeModal()
        {
            this.$parent.toggleModal('create', false);
        },
    },
};
</script>
