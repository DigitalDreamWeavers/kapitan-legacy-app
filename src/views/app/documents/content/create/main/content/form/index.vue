<template>
    <div class="card card-body border-top border-primary border-0 border-4">
        <div>
            <label>Fill-out the form appropriately.</label>
        </div>

        <form class="ap-form-stacked ap-margin-top"
            @submit.prevent="$parent.submit()">
            <fieldset class="ap-fieldset">

                <div class="accordion" id="form-accordion">
                    <div class="accordion-item"
                        v-show="!isBarangay">
                        <h2 class="accordion-header" id="form-barangay">
                            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse-form-barangay" aria-expanded="false" aria-controls="collapse-form-barangay">

                                <span :class="{ 'ap-text-danger ap-margin-right': hasError('barangayCode') }">
                                    <i class="lni lni-user ap-margin-right"></i> BARANGAY
                                </span>
                                <small class="ap-text-danger ap-text-italic"
                                    style="font-size: 11px;"
                                    v-if="hasError('barangayCode')">
                                    (Form contains remarks)
                                </small>

                            </button>
                        </h2>
                        <div id="collapse-form-barangay" class="accordion-collapse collapse" aria-labelledby="form-barangay" data-bs-parent="#form-accordion" style="">
                            <div class="accordion-body">

                                <barangay-component />

                            </div>
                        </div>
                    </div>

                    <div class="accordion-item"
                        v-show="!isBarangay && $route.query.constituentType != 1 ">
                        <h2 class="accordion-header" id="form-constituent">
                            <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapse-form-constituent" aria-expanded="true" aria-controls="collapse-form-constituent">

                                <span :class="{ 'ap-text-danger ap-margin-right': checkErrors(['constituentCode', 'constituent_type_id']) }">
                                    <i class="lni lni-user ap-margin-right"></i> CONSTITUENT
                                </span>
                                <small class="ap-text-danger ap-text-italic"
                                    style="font-size: 11px;"
                                    v-if="hasError('constituentCode')">
                                    (Form contains remarks)
                                </small>

                            </button>

                            
                        </h2>
                        <div id="collapse-form-constituent" class="accordion-collapse collapse show" aria-labelledby="form-constituent" data-bs-parent="#form-accordion" style="">
                            <div class="accordion-body">

                                <constituent-component />

                                <resident-component
                                    v-if="form.constituent_type_id == 2" />

                                <establishment-component
                                    v-else-if="form.constituent_type_id == 3" />

                                <building-component
                                    v-else-if="form.constituent_type_id == 4" />

                            </div>
                        </div>
                    </div>

                    <div class="accordion-item"
                        v-show="!isBarangay || $route.query.constituentType == 1">
                        <h2 class="accordion-header" id="form-template">
                            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse-form-template" aria-expanded="true" aria-controls="collapse-form-template">

                                <span :class="{ 'ap-text-danger ap-margin-right': hasError('templateCode') }">
                                    <i class="lni lni-user ap-margin-right"></i> TEMPLATE
                                </span>
                                <small class="ap-text-danger ap-text-italic"
                                    style="font-size: 11px;"
                                    v-if="hasError('templateCode')">
                                    (Form contains remarks)
                                </small>

                            </button>
                        </h2>
                        <div id="collapse-form-template" class="accordion-collapse collapse" aria-labelledby="form-template" data-bs-parent="#form-accordion" style="">
                            <div class="accordion-body"
                                v-if="hasBarangay">

                                <template-component />

                            </div>
                        </div>
                    </div>

                    <div class="accordion-item">
                        <h2 class="accordion-header" id="form-inputs-tables">
                            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse-form-inputs-tables" aria-expanded="false" aria-controls="collapse-form-inputs-tables">

                                <span :class="{ 'ap-text-danger ap-margin-right': checkErrors(['content.title', 'content.salutation', 'inputs', 'tables']) }">
                                    <i class="lni lni-user ap-margin-right"></i> INPUTS & TABLES
                                </span>
                                <small class="ap-text-danger ap-text-italic"
                                    style="font-size: 11px;"
                                    v-if="checkErrors(['inputs', 'tables'])">
                                    (Form contains remarks)
                                </small>

                            </button>
                        </h2>
                        <div id="collapse-form-inputs-tables" class="accordion-collapse collapse show" aria-labelledby="form-inputs-tables" data-bs-parent="#form-accordion" style=""
                            v-if="hasBarangay && hasTemplate">
                            <div class="accordion-body">

                                <inputs-component />

                                <tables-component />

                            </div>
                        </div>
                    </div>

                    <div class="accordion-item">
                        <h2 class="accordion-header" id="form-document">
                            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse-form-document" aria-expanded="false" aria-controls="collapse-form-document">

                                <span :class="{ 'ap-text-danger ap-margin-right': hasError('content.body') }">
                                    <i class="lni lni-user ap-margin-right"></i> COMPOSE DOCUMENT
                                </span>
                                <small class="ap-text-danger ap-text-italic"
                                    style="font-size: 11px;"
                                    v-if="hasError('content.body')">
                                    (Form contains remarks)
                                </small>

                            </button>
                        </h2>
                        <div id="collapse-form-document" class="accordion-collapse collapse" aria-labelledby="form-document" data-bs-parent="#form-accordion" style=""
                            v-if="hasBarangay && hasTemplate">
                            <div class="accordion-body">

                                <document-component />

                            </div>
                        </div>
                    </div>

                    <div class="accordion-item">
                        <h2 class="accordion-header" id="form-approval">
                            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse-form-approval" aria-expanded="false" aria-controls="collapse-form-approval">

                                <span :class="{ 'ap-text-danger ap-margin-right': checkErrors([
                                    'options.with_left_approval',
                                    'options.with_right_approval',
                                    'options.with_left_approval_substitute',
                                    'options.with_right_approval_substitute',
                                    'approvals.left_approval.label',
                                    'approvals.left_approval.name',
                                    'approvals.left_approval.position',
                                    'approvals.left_approval_substitute.label',
                                    'approvals.left_approval_substitute.name',
                                    'approvals.left_approval_substitute.position',
                                    'approvals.right_approval.label',
                                    'approvals.right_approval.name',
                                    'approvals.right_approval.position',
                                    'approvals.right_approval_substitute.label',
                                    'approvals.right_approval_substitute.name',
                                    'approvals.right_approval_substitute.position',
                                ]) }">
                                    <i class="lni lni-user ap-margin-right"></i> APPROVALS
                                </span>
                                <small class="ap-text-danger ap-text-italic"
                                    style="font-size: 11px;"
                                    v-if="checkErrors([
                                    'options.with_left_approval',
                                    'options.with_right_approval',
                                    'options.with_left_approval_substitute',
                                    'options.with_right_approval_substitute',
                                    'approvals.left_approval.label',
                                    'approvals.left_approval.name',
                                    'approvals.left_approval.position',
                                    'approvals.left_approval_substitute.label',
                                    'approvals.left_approval_substitute.name',
                                    'approvals.left_approval_substitute.position',
                                    'approvals.right_approval.label',
                                    'approvals.right_approval.name',
                                    'approvals.right_approval.position',
                                    'approvals.right_approval_substitute.label',
                                    'approvals.right_approval_substitute.name',
                                    'approvals.right_approval_substitute.position',
                                ])">
                                    (Form contains remarks)
                                </small>

                            </button>
                        </h2>
                        <div id="collapse-form-approval" class="accordion-collapse collapse" aria-labelledby="form-approval" data-bs-parent="#form-accordion" style=""
                            v-if="hasBarangay && hasTemplate">
                            <div class="accordion-body">

                                <left-approval-component />

                                <right-approval-component />

                            </div>
                        </div>
                    </div>

                    <div class="accordion-item">
                        <h2 class="accordion-header" id="form-settings">
                            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse-form-settings" aria-expanded="false" aria-controls="collapse-form-settings">

                                <span :class="{ 'ap-text-danger ap-margin-right': checkErrors([
                                    'options.with_barangay_id',
                                    'content.barangay_id',
                                    'options.with_control_no',
                                    'options.with_or_no',
                                    'content.or_no',
                                    'options.with_issuance_date',
                                    'content.issuance_date',
                                    'options.with_expiration_date',
                                    'content.expiration_date',
                                    'options.with_res_cert_no',
                                    'content.res_cert_no',
                                    'options.with_ctc_no',
                                    'content.ctc_no',
                                    'options.with_ctc_date',
                                    'content.ctc_date',
                                    'options.with_applicant_photo',
                                    'options.with_applicant_signature',
                                    'options.with_left_thumbmark',
                                    'options.with_right_thumbmark',
                                ]) }">
                                    <i class="lni lni-user ap-margin-right"></i> SETTINGS
                                </span>
                                <small class="ap-text-danger ap-text-italic"
                                    style="font-size: 11px;"
                                    v-if="checkErrors([
                                    'options.with_barangay_id',
                                    'content.barangay_id',
                                    'options.with_control_no',
                                    'options.with_or_no',
                                    'content.or_no',
                                    'options.with_issuance_date',
                                    'content.issuance_date',
                                    'options.with_expiration_date',
                                    'content.expiration_date',
                                    'options.with_res_cert_no',
                                    'content.res_cert_no',
                                    'options.with_ctc_no',
                                    'content.ctc_no',
                                    'options.with_ctc_date',
                                    'content.ctc_date',
                                    'options.with_applicant_photo',
                                    'options.with_applicant_signature',
                                    'options.with_left_thumbmark',
                                    'options.with_right_thumbmark',
                                ])">
                                    (Form contains remarks)
                                </small>

                            </button>
                        </h2>
                        <div id="collapse-form-settings" class="accordion-collapse collapse" aria-labelledby="form-settings" data-bs-parent="#form-accordion" style=""
                            v-if="hasBarangay && hasTemplate">
                            <div class="accordion-body">

                                <settings-component />

                            </div>
                        </div>
                    </div>

                </div>

            </fieldset>

            <div class="ap-margin-medium-top ap-text-center">
                <!-- <router-link
                    v-if="!isLoading('store') && !downloadLoading"
                    class="ap-button ap-button-default ap-button-full-rounded ap-margin-small-right ap-width-1-1"
                    to="/documents">
                    CANCEL
                </router-link>
                <ap-button
                    v-if="hasBarangay && !downloadLoading"
                    class="ap-width-1-1 ap-margin-xsmall-top"
                    type="button"
                    :color="'primary'"
                    :rounded="true"
                    :outline="true"
                    :loading="isLoading('store') || downloadLoading"
                    @click="$parent.submit()">
                    SAVE
                </ap-button> -->
                <ap-button
                    class="ap-width-1-1 ap-margin-top"
                    type="button"
                    :color="'primary'"
                    :rounded="true"
                    :loading="isLoading('store') || downloadLoading"
                    @click="$parent.submit(true)">
                    GENERATE
                </ap-button>
            </div>
        </form>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import { Form, Toast } from '@/utils';

import BarangayComponent from './content/barangay';
import ConstituentComponent from './content/constituent';
import TemplateComponent from './content/template';
import InputsComponent from './content/inputs';
import TablesComponent from './content/tables';
import DocumentComponent from './content/document';
import SettingsComponent from './content/settings';
import LeftApprovalComponent from './content/approval/left';
import RightApprovalComponent from './content/approval/right';

import ResidentComponent from './content/constituents/resident';
import EstablishmentComponent from './content/constituents/establishment';
import BuildingComponent from './content/constituents/building';

export default
{
    components:
    {
        BarangayComponent,
        ConstituentComponent,
        TemplateComponent,
        InputsComponent,
        TablesComponent,
        DocumentComponent,
        SettingsComponent,
        LeftApprovalComponent,
        RightApprovalComponent,

        ResidentComponent,
        EstablishmentComponent,
        BuildingComponent,
    },

    computed:
    {
        ...mapGetters({
            accessUser: 'auth/accessUser',
            isLoading: 'appDocument/isLoading',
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

        isBarangay()
        {
            return this.accessUser.account_type.id == 2;
        },

        hasBarangay()
        {
            return Object.keys(this.$parent.$data.barangay).length > 1;
        },

        hasConstituent()
        {
            return Object.keys(this.$parent.$data.constituent).length > 1;
        },

        hasTemplate()
        {
            return Object.keys(this.$parent.$data.template).length > 1;
        },

        downloadLoading()
        {
            return this.$parent.$data.downloadLoading;
        },

    },

    methods:
    {
        checkErrors(names)
        {
            let checking = false;

            names.forEach(name => {
                if (this.hasError(name)) checking = true;
            });

            return checking;
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },
    },
};
</script>
