<template>
    <ap-modal
        :isOpen.sync="$parent.$data.updateModal"
        :size="'container'"
        :isCenter="true">

        <ap-modal-body>
            <ap-modal-title>
                Update Document Template
            </ap-modal-title>

            <hr class="ap-margin-small-top">

            <div class="ap-margin-top">
                <form class="ap-form-stacked"
                    @submit.prevent="submit()">
                    <fieldset class="ap-fieldset">

                        <ap-grid>
                            <div class="ap-width-1-1@s ap-width-2-3@m ap-width-2-3@l">
                                <p class="ap-text-bold">
                                    DOCUMENT CONTENT
                                </p>
                                <ap-input
                                    type="text"
                                    :required="true"
                                    :readonly="isLoading('update')"
                                    :label="'* Title'"
                                    :placeholder="'ex. BARANGAY CERTIFICATE'"
                                    v-model="form.content.title"
                                    :error="hasError('content.title') ? errors.title[0] : ''"/>

                                <ap-input
                                    type="text"
                                    :required="true"
                                    :readonly="isLoading('update')"
                                    :label="'* Salutation'"
                                    :placeholder="'ex. TO WHOM MAY IT CONCERN:'"
                                    v-model="form.content.salutation"
                                    :error="hasError('content.salutation') ? errors.salutation[0] : ''"/>

                                <div class="ap-margin-top">
                                    <label class="ap-text-bold ap-form-label">
                                        * Body
                                    </label>
                                    <vue-editor
                                        v-model="form.content.body"
                                        :editorToolbar="customToolbar" />
                                    <small class="ap-text-bold ap-text-danger"
                                        v-if="hasError('content.body')">
                                        <i class="lni lni-close ap-margin-xsmall-right"></i> {{errors['content.body'][0]}}
                                    </small>
                                </div>
                            </div>
                            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                                <p class="ap-text-bold">
                                    DOCUMENT SETTINGS
                                </p>
                                <div class="ap-margin-small-top">
                                    <label for="update-option-with-barangay-id">
                                        <input class="ap-checkbox" id="update-option-with-barangay-id" type="checkbox"
                                            :true-value="1"
                                            :false-value="0"
                                            v-model="form.options.with_barangay_id">
                                        <span class="ap-margin-small-left">
                                            SHOW BARANGAY ID
                                        </span>
                                    </label>
                                </div>
                                <div class="ap-margin-small-top">
                                    <label for="update-option-with-control-no">
                                        <input class="ap-checkbox" id="update-option-with-control-no" type="checkbox"
                                            :true-value="1"
                                            :false-value="0"
                                            v-model="form.options.with_control_no">
                                        <span class="ap-margin-small-left">
                                            SHOW DOCUMENT NO.
                                        </span>
                                    </label>
                                </div>
                                <div class="ap-margin-small-top">
                                    <label for="update-option-with-issuance-date">
                                        <input class="ap-checkbox" id="update-option-with-issuance-date" type="checkbox"
                                            :true-value="1"
                                            :false-value="0"
                                            v-model="form.options.with_issuance_date">
                                        <span class="ap-margin-small-left">
                                            SHOW ISSUANCE DATE
                                        </span>
                                    </label>
                                </div>
                                <div class="ap-margin-small-top">
                                    <label for="update-option-with-expiration-date">
                                        <input class="ap-checkbox" id="update-option-with-expiration-date" type="checkbox"
                                            :true-value="1"
                                            :false-value="0"
                                            v-model="form.options.with_expiration_date">
                                        <span class="ap-margin-small-left">
                                            SHOW EXPIRATION DATE
                                        </span>
                                    </label>
                                </div>
                                <div class="ap-margin-small-top">
                                    <label for="update-option-with-or-no">
                                        <input class="ap-checkbox" id="update-option-with-or-no" type="checkbox"
                                            :true-value="1"
                                            :false-value="0"
                                            v-model="form.options.with_or_no">
                                        <span class="ap-margin-small-left">
                                            SHOW OR NO.
                                        </span>
                                    </label>
                                </div>

                                <p class="ap-text-bold ap-margin-top">
                                    APPLICANT SETTINGS
                                </p>


                                <div class="ap-margin-small-top">
                                    <label for="update-option-with-res-cert-no">
                                        <input class="ap-checkbox" id="update-option-with-res-cert-no" type="checkbox"
                                            :true-value="1"
                                            :false-value="0"
                                            v-model="form.options.with_res_cert_no">
                                        <span class="ap-margin-small-left">
                                            SHOW RESIDENT CERTIFICATE NO.
                                        </span>
                                    </label>
                                </div>
                                
                                <div class="ap-margin-small-top">
                                    <label for="update-option-with-ctc-no">
                                        <input class="ap-checkbox" id="update-option-with-ctc-no" type="checkbox"
                                            :true-value="1"
                                            :false-value="0"
                                            v-model="form.options.with_ctc_no">
                                        <span class="ap-margin-small-left">
                                            SHOW CTC NO.
                                        </span>
                                    </label>
                                </div>
                                <div class="ap-margin-small-top">
                                    <label for="update-option-with-ctc-issued">
                                        <input class="ap-checkbox" id="update-option-with-ctc-issued" type="checkbox"
                                            :true-value="1"
                                            :false-value="0"
                                            v-model="form.options.with_ctc_date">
                                        <span class="ap-margin-small-left">
                                            SHOW CTC DATE
                                        </span>
                                    </label>
                                </div>
                                
                                <div class="ap-margin-small-top">
                                    <label for="update-option-with-applicant-photo">
                                        <input class="ap-checkbox" id="update-option-with-applicant-photo" type="checkbox"
                                            :true-value="1"
                                            :false-value="0"
                                            v-model="form.options.with_applicant_photo">
                                        <span class="ap-margin-small-left">
                                            SHOW APPLICANT PHOTO
                                        </span>
                                    </label>
                                </div>
                                <div class="ap-margin-small-top">
                                    <label for="update-option-with-left-thumbmark">
                                        <input class="ap-checkbox" id="update-option-with-left-thumbmark" type="checkbox"
                                            :true-value="1"
                                            :false-value="0"
                                            v-model="form.options.with_left_thumbmark">
                                        <span class="ap-margin-small-left">
                                            SHOW LEFT THUMBMARK
                                        </span>
                                    </label>
                                </div>
                                <div class="ap-margin-small-top">
                                    <label for="update-option-with-right-thumbmark">
                                        <input class="ap-checkbox" id="update-option-with-right-thumbmark" type="checkbox"
                                            :true-value="1"
                                            :false-value="0"
                                            v-model="form.options.with_right_thumbmark">
                                        <span class="ap-margin-small-left">
                                            SHOW RIGHT THUMBMARK
                                        </span>
                                    </label>
                                </div>
                                
                            </div>
                        </ap-grid>

                    </fieldset>

                    
                    <div class="ap-margin ap-text-right">
                        <ap-button
                            v-if="!isLoading('update')"
                            type="button"
                            class="ap-margin-small-right"
                            @click="closeModal()">
                            Cancel
                        </ap-button>
                        <ap-button
                            type="submit"
                            :color="'primary'"
                            :outline="false"
                            :loading="isLoading('update')">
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

import { Form, Toast } from '@/utils';

import { VueEditor } from 'vue2-editor';

export default
{
    components:
    {
        VueEditor,
    },

    data()
    {
        return {
            errors: {},

            form:
            {
                certificate_type_id: '',
                view: 'default.content',
                sidebar:
                {
                    background_color: '',
                },
                content:
                {
                    title: '',
                    salutation: '',
                    body: '',
                },
                options:
                {
                    with_barangay_id: 1,
                    with_control_no: 1,
                    with_res_cert_no: 1,
                    with_or_no: 1,
                    with_ctc_no: 1,
                    with_ctc_date: 1,
                    with_issuance_date: 1,
                    with_expiration_date: 1,
                    with_applicant_photo: 1,
                    with_left_thumbmark: 1,
                    with_right_thumbmark: 1,
                },
            },

            customToolbar: [
                ["bold", "italic", "underline"]
            ],
        };
    },

    created()
    {
        this.initialize();
    },

    computed:
    {
        ...mapGetters({
            template: 'myBarangayTemplate/selected',
            isLoading: 'myBarangayTemplate/isLoading',
        }),
    },

    methods:
    {
        ...mapActions({
            update: 'myBarangayTemplate/update',
        }),

        async submit()
        {
            this.errors = {};
            
            const response = await this.update({
                url: `/my-barangay/template/${this.template.id}`,
                form: this.form,
            });

            if (response.status === 200)
            {
                this.closeModal();

                Toast.success({
                    message: 'Barangay template has been updated.'
                });
            }
            else if (response.status === 422)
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

        initialize()
        {
            this.form.certificate_type_id = this.template.certificate_type.id;
            this.form.view = this.template.view;
            this.form.sidebar.background_color = this.template.sidebar.background_color;
            this.form.options.with_barangay_id = this.template.options.with_barangay_id;
            this.form.options.with_control_no = this.template.options.with_control_no;
            this.form.options.with_or_no = this.template.options.with_or_no;
            this.form.options.with_ctc_no = this.template.options.with_ctc_no;
            this.form.options.with_ctc_issued = this.template.options.with_ctc_issued;
            this.form.options.with_ctc_date = this.template.options.with_ctc_date;
            this.form.options.with_res_cert_no = this.template.options.with_res_cert_no;
            this.form.options.with_issuance_date = this.template.options.with_issuance_date;
            this.form.options.with_expiration_date = this.template.options.with_expiration_date;
            this.form.options.with_applicant_photo = this.template.options.with_applicant_photo;
            this.form.options.with_left_thumbmark = this.template.options.with_left_thumbmark;
            this.form.options.with_right_thumbmark = this.template.options.with_right_thumbmark;
            this.form.content.title = this.template.content.title;
            this.form.content.salutation = this.template.content.salutation;
            this.form.content.body = this.template.content.body;
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },

        closeModal()
        {
            this.$parent.toggleModal('update', false);
        },
    },

    watch:
    {
        template()
        {
            this.initialize();
        },
    },
};
</script>
