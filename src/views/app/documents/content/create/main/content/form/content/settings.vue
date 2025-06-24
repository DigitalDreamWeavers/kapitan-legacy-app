<template>
    <div class="ap-margin-top">
        <p class="ap-text-bold">
            DOCUMENT SETTINGS
        </p>
        <ap-grid :gutter="'small'"
            class="ap-flex-middle">
            <div class="ap-width-1-1@s ap-width-4-5@m ap-width-4-5@l"
                :class="{ 'ap-opacity': !form.options.with_barangay_id }">
                <ap-input
                    type="text"
                    :required="form.options.with_barangay_id?true:false"
                    :readonly="!form.options.with_barangay_id"
                    :label="`${form.options.with_barangay_id?'* ':''}Barangay ID`"
                    :placeholder="'ex. XXXXXX'"
                    v-model="form.content.barangay_id"
                    :error="hasError('content.barangay_id') ? errors['content.barangay_id'][0] : ''"/>
            </div>
            <div class="ap-width-1-1@s ap-width-1-5@m ap-width-1-5@l">
                <div class="ap-text-center">
                    <!-- <label class="ap-text-bold ap-text-italic ap-form-label">
                        INCLUDE
                    </label> -->
                    <!-- <input
                        class="ap-checkbox"
                        type="checkbox"
                        :true-value="1"
                        :false-value="0"
                        v-model="form.options.with_barangay_id" /> -->
                    <h4
                        :data-tooltip="form.options.with_barangay_id ? 'INCLUDED':'NOT INCLUDED'">
                        <i class="lni lni-checkmark-circle ap-text-success" v-show="form.options.with_barangay_id"></i>
                        <i class="lni lni-cross-circle ap-text-default" v-show="!form.options.with_barangay_id"></i>
                    </h4>
                </div>
            </div>
        </ap-grid>

        <div class="ap-margin-xsmall-top">
            <small class="ap-text-bold ap-text-danger"
                v-if="hasError('options.with_barangay_id')">
                <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                {{errors['options.with_barangay_id'][0]}}
            </small>
        </div>

        <!-- <ap-grid :gutter="'small'">
            <div class="ap-width-1-1@s ap-width-4-5@m ap-width-4-5@l">
                <ap-input
                    type="text"
                    :required="form.options.with_control_no?true:false"
                    :readonly="isLoading('store')"
                    :label="`${form.options.with_control_no?'* ':''}Document No.`"
                    :placeholder="'ex. XXXXXX'"
                    v-model="form.content.control_no"
                    :error="hasError('content.control_no') ? errors.control_no[0] : ''"/>
            </div>
            <div class="ap-width-1-1@s ap-width-1-5@m ap-width-1-5@l">
                <div class="ap-text-center">
                    <label class="ap-text-bold ap-text-italic ap-form-label">
                        INCLUDE
                    </label>
                    <input
                        class="ap-checkbox"
                        type="checkbox"
                        :true-value="1"
                        :false-value="0"
                        v-model="form.options.with_control_no" />
                </div>
            </div>
        </ap-grid> -->

        <ap-grid :gutter="'small'"
            class="ap-flex-middle">
            <div class="ap-width-1-1@s ap-width-4-5@m ap-width-4-5@l"
                :class="{ 'ap-opacity': !form.options.with_issuance_date }">
                <ap-input
                    type="date"
                    :required="form.options.with_issuance_date?true:false"
                    :readonly="!form.options.with_issuance_date"
                    :label="`${form.options.with_issuance_date?'* ':''}Issuance Date`"
                    :placeholder="'ex. XXXXXX'"
                    v-model="form.content.issuance_date"
                    :error="hasError('content.issuance_date') ? errors['content.issuance_date'][0] : ''"/>
            </div>
            <div class="ap-width-1-1@s ap-width-1-5@m ap-width-1-5@l">
                <div class="ap-text-center">
                    <!-- <label class="ap-text-bold ap-text-italic ap-form-label">
                        INCLUDE
                    </label>
                    <input
                        class="ap-checkbox"
                        type="checkbox"
                        :true-value="1"
                        :false-value="0"
                        v-model="form.options.with_issuance_date" /> -->
                    <h4
                        :data-tooltip="form.options.with_issuance_date ? 'INCLUDED':'NOT INCLUDED'">
                        <i class="lni lni-checkmark-circle ap-text-success" v-show="form.options.with_issuance_date"></i>
                        <i class="lni lni-cross-circle ap-text-default" v-show="!form.options.with_issuance_date"></i>
                    </h4>
                </div>
            </div>
        </ap-grid>
        <div class="ap-margin-xsmall-top">
            <small class="ap-text-bold ap-text-danger"
                v-if="hasError('options.with_issuance_date')">
                <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                {{errors['options.with_issuance_date'][0]}}
            </small>
        </div>

        <ap-grid :gutter="'small'"
            class="ap-flex-middle">
            <div class="ap-width-1-1@s ap-width-4-5@m ap-width-4-5@l"
                :class="{ 'ap-opacity': !form.options.with_expiration_date }">
                <ap-input
                    type="date"
                    :required="form.options.with_expiration_date?true:false"
                    :readonly="!form.options.with_expiration_date"
                    :label="`${form.options.with_expiration_date?'* ':''}Expiration Date`"
                    :placeholder="'ex. XXXXXX'"
                    v-model="form.content.expiration_date"
                    :error="hasError('content.expiration_date') ? errors['content.expiration_date'][0] : ''"/>
            </div>
            <div class="ap-width-1-1@s ap-width-1-5@m ap-width-1-5@l">
                <div class="ap-text-center">
                    <!-- <label class="ap-text-bold ap-text-italic ap-form-label">
                        INCLUDE
                    </label>
                    <input
                        class="ap-checkbox"
                        type="checkbox"
                        :true-value="1"
                        :false-value="0"
                        v-model="form.options.with_expiration_date" /> -->
                    <h4
                        :data-tooltip="form.options.with_expiration_date ? 'INCLUDED':'NOT INCLUDED'">
                        <i class="lni lni-checkmark-circle ap-text-success" v-show="form.options.with_expiration_date"></i>
                        <i class="lni lni-cross-circle ap-text-default" v-show="!form.options.with_expiration_date"></i>
                    </h4>
                </div>
            </div>
        </ap-grid>
        <div class="ap-margin-xsmall-top">
            <small class="ap-text-bold ap-text-danger"
                v-if="hasError('options.with_expiration_date')">
                <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                {{errors['options.with_expiration_date'][0]}}
            </small>
        </div>

        <ap-grid :gutter="'small'"
            class="ap-flex-middle">
            <div class="ap-width-1-1@s ap-width-4-5@m ap-width-4-5@l"
                :class="{ 'ap-opacity': !form.options.with_or_no }">
                <ap-input
                    type="text"
                    :required="form.options.with_or_no?true:false"
                    :readonly="!form.options.with_or_no"
                    :label="`${form.options.with_or_no?'* ':''}OR No.`"
                    :placeholder="'ex. XXXXXX'"
                    v-model="form.content.or_no"
                    :error="hasError('content.or_no') ? errors['content.or_no'][0] : ''"/>
            </div>
            <div class="ap-width-1-1@s ap-width-1-5@m ap-width-1-5@l">
                <div class="ap-text-center">
                    <!-- <label class="ap-text-bold ap-text-italic ap-form-label">
                        INCLUDE
                    </label>
                    <input
                        class="ap-checkbox"
                        type="checkbox"
                        :disabled="true"
                        :true-value="1"
                        :false-value="0"
                        v-model="form.options.with_or_no" /> -->
                    <h4
                        :data-tooltip="form.options.with_or_no ? 'INCLUDED':'NOT INCLUDED'">
                        <i class="lni lni-checkmark-circle ap-text-success" v-show="form.options.with_or_no"></i>
                        <i class="lni lni-cross-circle ap-text-default" v-show="!form.options.with_or_no"></i>
                    </h4>
                </div>
            </div>
        </ap-grid>
        <div class="ap-margin-xsmall-top">
            <small class="ap-text-bold ap-text-danger"
                v-if="hasError('options.with_or_no')">
                <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                {{errors['options.with_or_no'][0]}}
            </small>
        </div>

        <ap-grid :gutter="'small'"
            class="ap-flex-middle">
            <div class="ap-width-1-1@s ap-width-4-5@m ap-width-4-5@l"
                :class="{ 'ap-opacity': !form.options.with_or_amount }">
                <ap-input
                    type="number"
                    :required="form.options.with_or_amount?true:false"
                    :readonly="!form.options.with_or_amount"
                    :label="`${form.options.with_or_amount?'* ':''}OR Amount`"
                    :placeholder="'ex. XXXXXX'"
                    v-model="form.content.or_amount"
                    :error="hasError('content.or_amount') ? errors['content.or_amount'][0] : ''"/>
            </div>
            <div class="ap-width-1-1@s ap-width-1-5@m ap-width-1-5@l">
                <div class="ap-text-center">
                    <!-- <label class="ap-text-bold ap-text-italic ap-form-label">
                        INCLUDE
                    </label>
                    <input
                        class="ap-checkbox"
                        type="checkbox"
                        :disabled="true"
                        :true-value="1"
                        :false-value="0"
                        v-model="form.options.with_or_amount" /> -->
                    <h4
                        :data-tooltip="form.options.with_or_amount ? 'INCLUDED':'NOT INCLUDED'">
                        <i class="lni lni-checkmark-circle ap-text-success" v-show="form.options.with_or_amount"></i>
                        <i class="lni lni-cross-circle ap-text-default" v-show="!form.options.with_or_amount"></i>
                    </h4>
                </div>
            </div>
        </ap-grid>
        <div class="ap-margin-xsmall-top">
            <small class="ap-text-bold ap-text-danger"
                v-if="hasError('options.with_or_amount')">
                <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                {{errors['options.with_or_amount'][0]}}
            </small>
        </div>

        <ap-grid :gutter="'small'"
            class="ap-flex-middle">
            <div class="ap-width-1-1@s ap-width-4-5@m ap-width-4-5@l"
                :class="{ 'ap-opacity': !form.options.with_qr_code }">
                <label class="ap-text-bold ap-form-label">
                {{`${form.options.with_qr_code?'* ':''}Qr Code`}}
            </label>
            </div>
            <div class="ap-width-1-1@s ap-width-1-5@m ap-width-1-5@l">
                <div class="ap-text-center">
                    <h4
                        :data-tooltip="form.options.with_qr_code ? 'INCLUDED':'NOT INCLUDED'">
                        <i class="lni lni-checkmark-circle ap-text-success" v-show="form.options.with_qr_code"></i>
                        <i class="lni lni-cross-circle ap-text-default" v-show="!form.options.with_qr_code"></i>
                    </h4>
                </div>
            </div>
        </ap-grid>
        <div class="ap-margin-xsmall-top">
            <small class="ap-text-bold ap-text-danger"
                v-if="hasError('options.with_qr_code')">
                <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                {{errors['options.with_qr_code'][0]}}
            </small>
        </div>

        <p class="ap-text-bold ap-margin-medium-top">
            APPLICANT SETTINGS
        </p>

        <div v-show="form.constituent_type_id == 2">
            <ap-grid :gutter="'small'">
                <div class="ap-width-1-1@s ap-width-4-5@m ap-width-4-5@l"
                    :class="{ 'ap-opacity': !form.options.with_res_cert_no }">
                    <ap-input
                        type="text"
                        :required="form.options.with_res_cert_no?true:false"
                        :readonly="!form.options.with_res_cert_no"
                        :label="`${form.options.with_res_cert_no?'* ':''}Resident No.`"
                        :placeholder="'ex. XXXXXX'"
                        v-model="form.content.res_cert_no"
                        :error="hasError('content.res_cert_no') ? errors['content.res_cert_no'][0] : ''"/>
                </div>
                <div class="ap-width-1-1@s ap-width-1-5@m ap-width-1-5@l">
                    <div class="ap-text-center">
                        <!-- <label class="ap-text-bold ap-text-italic ap-form-label">
                            INCLUDE
                        </label>
                        <input
                            class="ap-checkbox"
                            type="checkbox"
                            :true-value="1"
                            :false-value="0"
                            v-model="form.options.with_res_cert_no" /> -->
                        <h4
                            :data-tooltip="form.options.with_res_cert_no ? 'INCLUDED':'NOT INCLUDED'">
                            <i class="lni lni-checkmark-circle ap-text-success" v-show="form.options.with_res_cert_no"></i>
                            <i class="lni lni-cross-circle ap-text-default" v-show="!form.options.with_res_cert_no"></i>
                        </h4>
                    </div>
                </div>
            </ap-grid>
            <div class="ap-margin-xsmall-top">
                <small class="ap-text-bold ap-text-danger"
                    v-if="hasError('options.with_res_cert_no')">
                    <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                    {{errors['options.with_res_cert_no'][0]}}
                </small>
            </div>
        </div>
        
        <div>
            <ap-grid :gutter="'small'"
                class="ap-flex-middle">
                <div class="ap-width-1-1@s ap-width-4-5@m ap-width-4-5@l"
                    :class="{ 'ap-opacity': !form.options.with_ctc_no }">
                    <ap-input
                        type="text"
                        :required="form.options.with_ctc_no?true:false"
                        :readonly="!form.options.with_ctc_no"
                        :label="`${form.options.with_ctc_no?'* ':''}CTC No.`"
                        :placeholder="'ex. XXXXXX'"
                        v-model="form.content.ctc_no"
                        :error="hasError('content.ctc_no') ? errors['content.ctc_no'][0] : ''"/>
                </div>
                <div class="ap-width-1-1@s ap-width-1-5@m ap-width-1-5@l">
                    <div class="ap-text-center">
                        <!-- <label class="ap-text-bold ap-text-italic ap-form-label">
                            INCLUDE
                        </label>
                        <input
                            class="ap-checkbox"
                            type="checkbox"
                            :true-value="1"
                            :false-value="0"
                            v-model="form.options.with_ctc_no" /> -->
                        <h4
                            :data-tooltip="form.options.with_ctc_no ? 'INCLUDED':'NOT INCLUDED'">
                            <i class="lni lni-checkmark-circle ap-text-success" v-show="form.options.with_ctc_no"></i>
                            <i class="lni lni-cross-circle ap-text-default" v-show="!form.options.with_ctc_no"></i>
                        </h4>
                    </div>
                </div>
            </ap-grid>
            <div class="ap-margin-xsmall-top">
                <small class="ap-text-bold ap-text-danger"
                    v-if="hasError('options.with_ctc_no')">
                    <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                    {{errors['options.with_ctc_no'][0]}}
                </small>
            </div>
        </div>

        <div>
            <ap-grid :gutter="'small'">
                <div class="ap-width-1-1@s ap-width-4-5@m ap-width-4-5@l"
                    :class="{ 'ap-opacity': !form.options.with_ctc_date }">
                    <ap-input
                        type="date"
                        :required="form.options.with_ctc_date?true:false"
                        :readonly="!form.options.with_ctc_date"
                        :label="`${form.options.with_ctc_date?'* ':''}CTC Date`"
                        :placeholder="'ex. XXXXXX'"
                        v-model="form.content.ctc_date"
                        :error="hasError('content.ctc_date') ? errors['content.ctc_date'][0] : ''"/>
                </div>
                <div class="ap-width-1-1@s ap-width-1-5@m ap-width-1-5@l">
                    <div class="ap-text-center">
                        <!-- <label class="ap-text-bold ap-text-italic ap-form-label">
                            INCLUDE
                        </label>
                        <input
                            class="ap-checkbox"
                            type="checkbox"
                            :true-value="1"
                            :false-value="0"
                            v-model="form.options.with_ctc_date" /> -->
                        <h4
                            :data-tooltip="form.options.with_ctc_date ? 'INCLUDED':'NOT INCLUDED'">
                            <i class="lni lni-checkmark-circle ap-text-success" v-show="form.options.with_ctc_date"></i>
                            <i class="lni lni-cross-circle ap-text-default" v-show="!form.options.with_ctc_date"></i>
                        </h4>
                    </div>
                </div>
            </ap-grid>
            <div class="ap-margin-xsmall-top">
                <small class="ap-text-bold ap-text-danger"
                    v-if="hasError('options.with_ctc_date')">
                    <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                    {{errors['options.with_ctc_date'][0]}}
                </small>
            </div>
        </div>

        <div>
            <ap-grid :gutter="'small'">
                <div class="ap-width-1-1@s ap-width-4-5@m ap-width-4-5@l"
                    :class="{ 'ap-opacity': !form.options.with_ctc_place }">
                    <ap-input
                        type="text"
                        :required="form.options.with_ctc_place?true:false"
                        :readonly="!form.options.with_ctc_place"
                        :label="`${form.options.with_ctc_place?'* ':''}CTC Place`"
                        :placeholder="'ex. OLONGAPO CITY'"
                        v-model="form.content.ctc_place"
                        :error="hasError('content.ctc_place') ? errors['content.ctc_place'][0] : ''"/>
                </div>
                <div class="ap-width-1-1@s ap-width-1-5@m ap-width-1-5@l">
                    <div class="ap-text-center">
                        <!-- <label class="ap-text-bold ap-text-italic ap-form-label">
                            INCLUDE
                        </label>
                        <input
                            class="ap-checkbox"
                            type="checkbox"
                            :true-value="1"
                            :false-value="0"
                            v-model="form.options.with_ctc_place" /> -->
                        <h4
                            :data-tooltip="form.options.with_ctc_place ? 'INCLUDED':'NOT INCLUDED'">
                            <i class="lni lni-checkmark-circle ap-text-success" v-show="form.options.with_ctc_place"></i>
                            <i class="lni lni-cross-circle ap-text-default" v-show="!form.options.with_ctc_place"></i>
                        </h4>
                    </div>
                </div>
            </ap-grid>
            <div class="ap-margin-xsmall-top">
                <small class="ap-text-bold ap-text-danger"
                    v-if="hasError('options.with_ctc_place')">
                    <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                    {{errors['options.with_ctc_place'][0]}}
                </small>
            </div>
        </div>

        <ap-grid :gutter="'small'"
            class="ap-flex-middle">
            <div class="ap-width-1-1@s ap-width-4-5@m ap-width-4-5@l"
                :class="{ 'ap-opacity': !form.options.with_applicant_photo }">
                <label class="ap-text-bold ap-form-label">
                {{`${form.options.with_applicant_photo?'* ':''}Applicant Photo`}}
            </label>
            </div>
            <div class="ap-width-1-1@s ap-width-1-5@m ap-width-1-5@l">
                <div class="ap-text-center">
                    <h4
                        :data-tooltip="form.options.with_applicant_photo ? 'INCLUDED':'NOT INCLUDED'">
                        <i class="lni lni-checkmark-circle ap-text-success" v-show="form.options.with_applicant_photo"></i>
                        <i class="lni lni-cross-circle ap-text-default" v-show="!form.options.with_applicant_photo"></i>
                    </h4>
                </div>
            </div>
        </ap-grid>
        <div class="ap-margin-xsmall-top">
            <small class="ap-text-bold ap-text-danger"
                v-if="hasError('options.with_applicant_photo')">
                <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                {{errors['options.with_applicant_photo'][0]}}
            </small>
        </div>

        <ap-grid :gutter="'small'"
            class="ap-flex-middle">
            <div class="ap-width-1-1@s ap-width-4-5@m ap-width-4-5@l"
                :class="{ 'ap-opacity': !form.options.with_applicant_signature }">
                <label class="ap-text-bold ap-form-label">
                {{`${form.options.with_applicant_signature?'* ':''}Applicant Signature`}}
            </label>
            </div>
            <div class="ap-width-1-1@s ap-width-1-5@m ap-width-1-5@l">
                <div class="ap-text-center">
                    <h4
                        :data-tooltip="form.options.with_applicant_signature ? 'INCLUDED':'NOT INCLUDED'">
                        <i class="lni lni-checkmark-circle ap-text-success" v-show="form.options.with_applicant_signature"></i>
                        <i class="lni lni-cross-circle ap-text-default" v-show="!form.options.with_applicant_signature"></i>
                    </h4>
                </div>
            </div>
        </ap-grid>
        <div class="ap-margin-xsmall-top">
            <small class="ap-text-bold ap-text-danger"
                v-if="hasError('options.with_applicant_signature')">
                <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                {{errors['options.with_applicant_signature'][0]}}
            </small>
        </div>

        <div v-show="form.constituent_type_id == 2">
            <ap-grid :gutter="'small'"
                class="ap-flex-middle">
                <div class="ap-width-1-1@s ap-width-4-5@m ap-width-4-5@l"
                    :class="{ 'ap-opacity': !form.options.with_left_thumbmark }">
                    <label class="ap-text-bold ap-form-label">
                    {{`${form.options.with_left_thumbmark?'* ':''}Left Thumbmark`}}
                </label>
                </div>
                <div class="ap-width-1-1@s ap-width-1-5@m ap-width-1-5@l">
                    <div class="ap-text-center">
                        <h4
                            :data-tooltip="form.options.with_left_thumbmark ? 'INCLUDED':'NOT INCLUDED'">
                            <i class="lni lni-checkmark-circle ap-text-success" v-show="form.options.with_left_thumbmark"></i>
                            <i class="lni lni-cross-circle ap-text-default" v-show="!form.options.with_left_thumbmark"></i>
                        </h4>
                    </div>
                </div>
            </ap-grid>
            <div class="ap-margin-xsmall-top">
                <small class="ap-text-bold ap-text-danger"
                    v-if="hasError('options.with_left_thumbmark')">
                    <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                    {{errors['options.with_left_thumbmark'][0]}}
                </small>
            </div>
        </div>


        <div v-show="form.constituent_type_id == 2">
            <ap-grid :gutter="'small'"
                class="ap-flex-middle">
                <div class="ap-width-1-1@s ap-width-4-5@m ap-width-4-5@l"
                    :class="{ 'ap-opacity': !form.options.with_right_thumbmark }">
                    <label class="ap-text-bold ap-form-label">
                    {{`${form.options.with_right_thumbmark?'* ':''}Right Thumbmark`}}
                </label>
                </div>
                <div class="ap-width-1-1@s ap-width-1-5@m ap-width-1-5@l">
                    <div class="ap-text-center">
                        <h4
                            :data-tooltip="form.options.with_right_thumbmark ? 'INCLUDED':'NOT INCLUDED'">
                            <i class="lni lni-checkmark-circle ap-text-success" v-show="form.options.with_right_thumbmark"></i>
                            <i class="lni lni-cross-circle ap-text-default" v-show="!form.options.with_right_thumbmark"></i>
                        </h4>
                    </div>
                </div>
            </ap-grid>
            <div class="ap-margin-xsmall-top">
                <small class="ap-text-bold ap-text-danger"
                    v-if="hasError('options.with_right_thumbmark')">
                    <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                    {{errors['options.with_right_thumbmark'][0]}}
                </small>
            </div>
        </div>
        
    </div>
</template>

<script>
import { mapGetters } from 'vuex';

import { Form, Dater } from '@/utils';

export default
{
    computed:
    {
        ...mapGetters({
            isLoading: 'appDocument/isLoading',
        }),

        errors:
        {
            get()
            {
                return this.$parent.$parent.$data.errors;
            },

            set(value)
            {
                this.$parent.$parent.$data.errors = value;
            },
        },

        form()
        {
            return this.$parent.$parent.$data.form;
        },

        barangay()
        {
            return this.$parent.$parent.$data.barangay;
        },

        hasBarangay()
        {
            return Object.keys(this.barangay).length > 0;
        },

        constituent()
        {
            return this.$parent.$parent.$data.constituent;
        },

        hasConstituent()
        {
            return Object.keys(this.constituent).length > 0;
        },

        template()
        {
            return this.$parent.$parent.$data.template;
        },

        hasTemplate()
        {
            return Object.keys(this.template).length > 0;
        },
    },

    methods:
    {
        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },
    },
};
</script>
