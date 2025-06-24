<template>
    <div>
        <div>
            <div class="ap-preview-content"
                v-html="modifiedContentBody"></div>
        </div>

        <div class="ap-margin-top">
            <ap-grid>
                <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                    <div class="ap-text-center ap-margin-top"
                        v-show="document.options.with_applicant_photo">
                        <ap-avatar
                            :shape="'default'"
                            :size="'large'"
                            :src="constituent.owner_photo"
                            :label="'EST'" />
                    </div>

                    <div class="ap-margin-large-top ap-text-center"
                        v-show="document.options.with_applicant_signature">
                        <div style="border-top: 1px solid black;"></div>
                        <small>
                            SIGNATURE
                        </small>
                    </div>
                </div>
                <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l"></div>
            </ap-grid>
        </div>

        <div class="ap-margin-large-top">
            <ap-grid>
                <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                    <div v-show="document.options.with_left_approval">
                        <small>
                            {{document.approvals.left_approval.label ? document.approvals.left_approval.label : ''}}
                        </small>

                        <div class="ap-margin-remove-top ap-text-center"
                            v-if="document.options.with_left_approval_signature">
                            <img :src="document.left_signature" style="width: 180px; height: 60px; margin-top: -10px;" alt="LEFT APPROVAL SIGNATURE">
                            <p class="ap-margin-remove" style="margin-top: -10px !important;">
                                {{document.approvals.left_approval.name}}
                            </p>
                            <small>
                                {{document.approvals.left_approval.position}}
                            </small>
                        </div>

                        <div class="ap-margin-medium-top ap-text-center"
                            v-else>
                            <!-- <div style="border-top: 1px solid black;"></div> -->
                            <p class="ap-margin-remove">
                                {{document.approvals.left_approval.name}}
                            </p>
                            <small>
                                {{document.approvals.left_approval.position}}
                            </small>
                        </div>
                    </div>

                    <div v-if="document.options.with_left_approval_substitute"
                        class="ap-margin-top">
                        <small>
                            {{document.approvals.left_approval_substitute.label ? document.approvals.left_approval_substitute.label : ''}}
                        </small>

                        <div class="ap-margin-remove-top ap-text-center"
                            v-if="document.options.with_left_approval_substitute_signature">
                            <img :src="document.left_signature_substitute" style="width: 180px; height: 60px; margin-top: -10px;" alt="LEFT APPROVAL SIGNATURE">
                            <p class="ap-margin-remove" style="margin-top: -10px !important;">
                                {{document.approvals.left_approval_substitute.name}}
                            </p>
                            <small>
                                {{document.approvals.left_approval_substitute.position}}
                            </small>
                        </div>

                        <div class="ap-margin-medium-top ap-text-center"
                            v-else>
                            <!-- <div style="border-top: 1px solid black;"></div> -->
                            <p class="ap-margin-remove">
                                {{document.approvals.left_approval_substitute.name}}
                            </p>
                            <small>
                                {{document.approvals.left_approval_substitute.position}}
                            </small>
                        </div>
                    </div>
                    
                </div>
                <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                    <div v-show="document.options.with_right_approval">
                        <small>
                            {{document.approvals.right_approval.label ? document.approvals.right_approval.label : ''}}
                        </small>


                        <div class="ap-margin-remove-top ap-text-center"
                            v-if="document.options.with_right_approval_signature">
                            <img :src="document.right_signature" style="width: 180px; height: 60px; margin-top: -10px;" alt="RIGHT APPROVAL SIGNATURE">
                            <p class="ap-margin-remove" style="margin-top: -10px !important;">
                                {{document.approvals.right_approval.name}}
                            </p>
                            <small>
                                {{document.approvals.right_approval.position}}
                            </small>
                        </div>

                        <div class="ap-margin-medium-top ap-text-center"
                            v-else>
                            <!-- <div style="border-top: 1px solid black;"></div> -->
                            <p class="ap-margin-remove">
                                {{document.approvals.right_approval.name}}
                            </p>
                            <small>
                                {{document.approvals.right_approval.position}}
                            </small>
                        </div>
                    </div>

                    <div v-if="document.options.with_right_approval_substitute"
                        class="ap-margin-top">
                        <small>
                            {{document.approvals.right_approval_substitute.label ? document.approvals.right_approval_substitute.label : ''}}
                        </small>


                        <div class="ap-margin-remove-top ap-text-center"
                            v-if="document.options.with_right_approval_substitute_signature">
                            <img :src="document.right_signature_substitute" style="width: 180px; height: 60px; margin-top: -10px;" alt="RIGHT APPROVAL SIGNATURE">
                            <p class="ap-margin-remove" style="margin-top: -10px !important;">
                                {{document.approvals.right_approval_substitute.name}}
                            </p>
                            <small>
                                {{document.approvals.right_approval_substitute.position}}
                            </small>
                        </div>

                        <div class="ap-margin-medium-top ap-text-center"
                            v-else>
                            <!-- <div style="border-top: 1px solid black;"></div> -->
                            <p class="ap-margin-remove">
                                {{document.approvals.right_approval_substitute.name}}
                            </p>
                            <small>
                                {{document.approvals.right_approval_substitute.position}}
                            </small>
                        </div>
                    </div>
                    
                </div>
            </ap-grid>

            <ap-grid
                class="ap-margin-medium-top">
                <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l"></div>
                <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                    <div class="ap-text-spacing-reduce">
                        <ap-grid :gutter="'small'"
                            v-if="document.options.with_barangay_id"
                            class="ap-margin-remove-top">
                            <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                                <small style="font-size: 10px;">
                                    BARANGAY ID:
                                </small>
                            </div>
                            <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l ap-text-right">
                                <small class="ap-text-bold"
                                    style="font-size: 10px;">
                                    {{contentBarangayId}}
                                </small>
                            </div>
                        </ap-grid>

                        <ap-grid :gutter="'small'"
                            v-if="document.options.with_control_no"
                            class="ap-margin-remove-top">
                            <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                                <small style="font-size: 10px;">
                                    DOCUMENT NO.
                                </small>
                            </div>
                            <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l ap-text-right">
                                <small class="ap-text-bold"
                                    style="font-size: 10px;">
                                    {{contentControlNo}}
                                </small>
                            </div>
                        </ap-grid>

                        <ap-grid :gutter="'small'"
                            v-if="document.options.with_or_no"
                            class="ap-margin-remove-top">
                            <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                                <small style="font-size: 10px;">
                                    OR NO.
                                </small>
                            </div>
                            <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l ap-text-right">
                                <small class="ap-text-bold"
                                    style="font-size: 10px;">
                                    {{contentOrNo}}
                                </small>
                            </div>
                        </ap-grid>

                        <ap-grid :gutter="'small'"
                            v-if="document.options.with_or_amount"
                            class="ap-margin-remove-top">
                            <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                                <small style="font-size: 10px;">
                                    OR AMOUNT
                                </small>
                            </div>
                            <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l ap-text-right">
                                <small class="ap-text-bold"
                                    style="font-size: 10px;">
                                    {{contentOrAmount}}
                                </small>
                            </div>
                        </ap-grid>

                        <ap-grid :gutter="'small'"
                            v-if="document.options.with_ctc_no"
                            class="ap-margin-remove-top">
                            <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                                <small style="font-size: 10px;">
                                    CTC NO.
                                </small>
                            </div>
                            <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l ap-text-right">
                                <small class="ap-text-bold"
                                    style="font-size: 10px;">
                                    {{contentCtcNo}}
                                </small>
                            </div>
                        </ap-grid>

                        <ap-grid :gutter="'small'"
                            v-if="document.options.with_ctc_no"
                            class="ap-margin-remove-top">
                            <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                                <small style="font-size: 10px;">
                                    CTC DATE
                                </small>
                            </div>
                            <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l ap-text-right">
                                <small class="ap-text-bold"
                                    style="font-size: 10px;">
                                    {{contentCtcDate}}
                                </small>
                            </div>
                        </ap-grid>

                        <ap-grid :gutter="'small'"
                            v-if="document.options.with_ctc_place"
                            class="ap-margin-remove-top">
                            <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                                <small style="font-size: 10px;">
                                    CTC PLACE
                                </small>
                            </div>
                            <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l ap-text-right">
                                <small class="ap-text-bold"
                                    style="font-size: 10px;">
                                    {{contentCtcPlace}}
                                </small>
                            </div>
                        </ap-grid>
                    </div>
                </div>
            </ap-grid>

        </div>

        <div class="ap-margin-medium-top ap-text-center">
            <h6 class="ap-text-italic">
                "{{barangay.tagline}}"
            </h6>
        </div>
    </div>
</template>

<script>
import { mapGetters } from 'vuex';

import { Dater, Text } from '@/utils';

export default
{
    computed:
    {
        ...mapGetters({
            document: 'appDocument/selected',
            isLoading: 'appDocument/isLoading',
        }),

        barangay()
        {
            return this.document.barangay;
        },

        constituent()
        {
            return this.document.constituent;
        },

        contentTitle()
        {
            return this.document.content.title
                ? this.document.content.title
                : '{{content_title}}';
        },

        contentSalutation()
        {
            return this.document.content.salutation
                ? this.document.content.salutation
                : '{{content_salutation}}';
        },

        contentBarangayId()
        {
            return this.document.content.barangay_id
                ? this.document.content.barangay_id.toUpperCase()
                : '';
        },

        contentControlNo()
        {
            return this.document.code;
        },

        contentOrNo()
        {
            return this.document.content.or_no
                ? this.document.content.or_no.toUpperCase()
                : '';
        },

        contentOrAmount()
        {
            return this.document.content.or_amount
                ? Text.currency(this.document.content.or_amount)
                : Text.currency(0);
        },

        contentCtcNo()
        {
            return this.document.content.ctc_no
                ? this.document.content.ctc_no.toUpperCase()
                : '';
        },

        contentCtcDate()
        {
            return this.document.content.ctc_date
                ? Dater.format(this.document.content.ctc_date).toUpperCase()
                : '';
        },

        contentCtcPlace()
        {
            return this.document.content.ctc_place
                ? this.document.content.ctc_place.toUpperCase()
                : '';
        },

        establishmentName()
        {
            return this.constituent.name.toUpperCase();
        },

        establishmentType()
        {
            return this.constituent.type
                ? this.constituent.type.toUpperCase()
                : '{{establishment_type}}';
        },

        address()
        {
            return this.constituent.address
                ? this.constituent.address.toUpperCase()
                : '{{establishment_address}}';
        },

        ownerName()
        {
            return this.constituent.owner_name
                ? this.constituent.owner_name.toUpperCase()
                : '{{establishment_owner_name}}';
        },

        ownerContactNo()
        {
            return this.constituent.owner_contact_no
                ? this.constituent.owner_contact_no.toUpperCase()
                : '{{establishment_owner_contact_no}}';
        },

        ownerAddress()
        {
            return this.constituent.owner_address
                ? this.constituent.owner_address.toUpperCase()
                : '{{establishment_owner_address}}';
        },

        modifiedContentBody()
        {
            let body = this.document.content.body;

            let inputs = this.document.inputs;

            let tables = this.document.tables;

            body = body.replaceAll('{{content_title}}', this.contentTitle);

            body = body.replaceAll('{{content_salutation}}', this.contentSalutation);

            body = body.replaceAll('{{box_checked}}', '<span class="bx bx-checkbox-checked" style="font-size: 60px; line-height: 36px; vertical-align: middle;"></span>');

            body = body.replaceAll('{{box_unchecked}}', '<span class="bx bx-checkbox" style="font-size: 60px; line-height: 36px; vertical-align: middle;"></span>');

            body = body.replaceAll('{{establishment_name}}', this.establishmentName);

            body = body.replaceAll('{{establishment_type}}', this.establishmentType);

            body = body.replaceAll('{{establishment_address}}', this.address);

            body = body.replaceAll('{{establishment_owner_name}}', this.ownerName);

            body = body.replaceAll('{{establishment_owner_contact_no}}', this.ownerContactNo);

            body = body.replaceAll('{{establishment_owner_address}}', this.ownerAddress);
            
            if (inputs.length)
            {
                inputs.forEach(row => {
                    body = body.replaceAll(`{{${row.key}}}`, row.value);
                });
            }

            if (tables.length)
            {
                tables.forEach(row => {
                    body = body.replaceAll(`{{${row.key}}}`, this.formTable(row));
                });
            }

            return body;
        },
    },

    methods:
    {
        formTable(table)
        {
            let fields = table.fields;
            let values = table.values;

            let html = '<div class="ap-margin-top"><table class="ap-table ap-table-divider ap-table-small" border="1"><thead><tr>';

            fields.forEach(row => {
                html += `<th style="font-size: 10px;">${row.label}</th>`;
            });

            html += '</tr></thead>';

            html += '<tbody style="font-size: 10px; font-weight: 600;">';

            if(values.length)
            {
                values.forEach(value => {
                
                    html += '<tr>';

                    fields.forEach((field, index) => {

                        html += `<td>${value[field.key]}</td>`;

                        if (index == fields.length-1) html += '</tr>'
                    });
                });
            }

            html += '</tbody></table></div>';

            return html;
        }
    },
};
</script>