<template>
    <div>
        <p class="ap-text-bold ap-margin-medium-top ap-text-primary">
            CONTENT OF DOCUMENT
        </p>

        <hr>

        <div class="ap-margin-top">

            <div class="ap-margin">
                <div>
                    <small class="ap-text-bold ap-text-italic">
                        Title & Subtitle inputs:
                    </small>
                </div>

                <div class="ap-inline">
                    <ap-button
                        type="button"
                        class="ap-margin-xsmall-top ap-margin-xsmall-right"
                        :color="'default'"
                        :size="'small'"
                        :outline="true"
                        @click="addContent('content_title')">
                        TITLE
                    </ap-button>
                    <ap-button
                        type="button"
                        class="ap-margin-xsmall-top ap-margin-xsmall-right"
                        :color="'default'"
                        :size="'small'"
                        :outline="true"
                        @click="addContent('content_subtitle')">
                        SUBTITLE
                    </ap-button>
                </div>
            </div>

            <div class="ap-margin">
                <div>
                    <small class="ap-text-bold ap-text-italic">
                        Complainant & Respondent inputs:
                    </small>
                </div>

                <div class="ap-inline">
                    <ap-button
                        v-for="(item, index) in complainantRespondentInputs"
                        :key="index"
                        type="button"
                        class="ap-margin-xsmall-top ap-margin-xsmall-right"
                        :color="'default'"
                        :size="'small'"
                        :outline="true"
                        @click="addContent(item.key)">
                        {{item.label}}
                    </ap-button>
                </div>
            </div>

            <div class="ap-margin">
                <div>
                    <small class="ap-text-bold ap-text-italic">
                        Lupon & Pangkat inputs:
                    </small>
                </div>

                <div class="ap-inline">
                    <ap-button
                        v-for="(item, index) in luponPangkatInputs"
                        :key="index"
                        type="button"
                        class="ap-margin-xsmall-top ap-margin-xsmall-right"
                        :color="'default'"
                        :size="'small'"
                        :outline="true"
                        @click="addContent(item.key)">
                        {{item.label}}
                    </ap-button>
                </div>
            </div>

            <div class="ap-margin">
                <div>
                    <small class="ap-text-bold ap-text-italic">
                        Other inputs:
                    </small>
                </div>

                <div class="ap-inline">
                    <ap-button
                        v-for="(item, index) in otherInputs"
                        :key="index"
                        type="button"
                        class="ap-margin-xsmall-top ap-margin-xsmall-right"
                        :color="'default'"
                        :size="'small'"
                        :outline="true"
                        @click="addContent(item.key)">
                        {{item.label}}
                    </ap-button>
                </div>
            </div>

            <div class="ap-margin"
                v-if="!isLoading('edit') && form.inputs.length">
                <div>
                    <small class="ap-text-bold ap-text-italic">
                        Words/Phrases inputs:
                    </small>
                </div>
                
                <div class="ap-inline">
                    <ap-button
                        v-for="(item, index) in form.inputs"
                        :key="index"
                        type="button"
                        class="ap-margin-xsmall-top ap-margin-xsmall-right"
                        :color="'default'"
                        :size="'small'"
                        :outline="true"
                        @click="addContent(item.key)">
                        {{item.label}}
                    </ap-button>
                </div>
            </div>

            <div class="ap-margin"
                v-if="!isLoading('edit') && form.tables.length">
                <div>
                    <small class="ap-text-bold ap-text-italic">
                        Table inputs:
                    </small>
                </div>
                

                <div class="ap-inline">
                    <ap-button
                        v-for="(item, index) in form.tables"
                        :key="index"
                        type="button"
                        class="ap-margin-xsmall-top ap-margin-xsmall-right"
                        :color="'default'"
                        :size="'small'"
                        :outline="true"
                        @click="addContent(item.key)">
                        {{item.label}}
                    </ap-button>
                </div>
            </div>

            <div class="ap-margin">
                <div>
                    <small class="ap-text-bold ap-text-italic">
                        Object inputs:
                    </small>
                </div>

                <div class="ap-inline">
                    <ap-button
                        type="button"
                        class="ap-margin-xsmall-top ap-margin-xsmall-right"
                        :color="'default'"
                        :size="'small'"
                        :outline="true"
                        @click="addContent('box_unchecked')">
                        Box (Unchecked)
                    </ap-button>
                    <ap-button
                        type="button"
                        class="ap-margin-xsmall-top ap-margin-xsmall-right"
                        :color="'default'"
                        :size="'small'"
                        :outline="true"
                        @click="addContent('box_checked')">
                        Box (Checked)
                    </ap-button>
                </div>
            </div>
            
            <vue-editor
                v-if="!isLoading('edit')"
                v-model="form.content.body"
                :editorToolbar="customToolbar" />
            <div class="ap-margin-top"
                v-else>
                <ap-placeholder
                    :size="'medium'" />
                <ap-placeholder
                    class="ap-margin-xsmall-top"
                    :size="'medium'" />
                <ap-placeholder
                    class="ap-margin-xsmall-top"
                    :size="'medium'" />
            </div>

            <small class="ap-text-bold ap-text-danger"
                v-if="hasError('content.body')">
                <i class="bx bx-info-circle"></i> {{errors['content.body'][0]}}
            </small>
        </div>
    </div>
</template>

<script>
import { mapGetters } from 'vuex';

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
            customToolbar: [
                ["bold", "italic", "underline"],
                [{ align: "" }, { align: "center" }, { align: "right"}, { align: "justify"}],
                [{ header: [false, 1, 2, 3, 4, 5, 6] }],
                [{ indent: "-1" }, { indent: "+1" }],
                [{ color: [] }]
            ],

            caseHeaderInputs: [
                {
                    label: 'FULL CASE HEADER',
                    key: 'full_case_header',
                },
            ],

            complainantRespondentInputs: [
                {
                    label: 'COMPLAINANT NAME',
                    key: 'complainant_name',
                },
                {
                    label: 'COMPLAINANT ADDRESS',
                    key: 'complainant_address',
                },
                {
                    label: 'COMPLAINANT CONTACT NO.',
                    key: 'complainant_mobile_no',
                },
                {
                    label: 'RESPONDENT NAME',
                    key: 'respondent_name',
                },
                {
                    label: 'RESPONDENT ADDRESS',
                    key: 'respondent_address',
                },
                {
                    label: 'RESPONDENT CONTACT NO.',
                    key: 'respondent_mobile_no',
                },
                {
                    label: 'COMPLAINANT AS SIGNATURE',
                    key: 'complainant_signature',
                },
                {
                    label: 'RESPONDENT AS SIGNATURE',
                    key: 'respondent_signature',
                },
                {
                    label: 'COMPLAINANT & RESPONDENT AS SIGNATURE (CENTER)',
                    key: 'complainant_respondent_signature_center',
                },
                {
                    label: 'RESPONDENT & COMPLAINANT AS SIGNATURE (CENTER)',
                    key: 'respondent_complainant_signature_center',
                },
            ],

            luponPangkatInputs: [
                {
                    label: 'PUNONG BARANGAY',
                    key: 'punong_barangay_name',
                },
                {
                    label: 'PUNONG BARANGAY W/ POSITION',
                    key: 'punong_barangay_with_position',
                },
                {
                    label: 'LUPON CHAIRMAN',
                    key: 'lupon_chairman_name',
                },
                {
                    label: 'LUPON CHAIRMAN W/ POSITION',
                    key: 'lupon_chairman_with_position',
                },
                {
                    label: 'LUPON SECRETARY',
                    key: 'lupon_secretary_name',
                },
                {
                    label: 'LUPON SECRETARY W/ POSITION',
                    key: 'lupon_secretary_with_position',
                },
                {
                    label: 'PANGKAT CHAIRMAN',
                    key: 'pangkat_chairman_name',
                },
                {
                    label: 'PANGKAT CHAIRMAN W/ POSITION',
                    key: 'pangkat_chairman_with_position',
                },
                {
                    label: 'PANGKAT SECRETARY',
                    key: 'pangkat_secretary_name',
                },
                {
                    label: 'PANGKAT SECRETARY W/ POSITION',
                    key: 'pangkat_secretary_with_position',
                },
                {
                    label: 'PANGKAT MEMBER',
                    key: 'pangkat_member_name',
                },
                {
                    label: 'PANGKAT MEMBER W/ POSITION',
                    key: 'pangkat_member_with_position',
                },
                {
                    label: 'WARRANT OFFICER',
                    key: 'warrant_officer_name',
                },
                {
                    label: 'WARRANT OFFICER W/ POSITION',
                    key: 'warrant_officer_with_position',
                },
            ],

            otherInputs: [
                {
                    label: 'DATE TODAY',
                    key: 'date_today',
                },
            ]
        };
    },

    computed:
    {
        ...mapGetters({
            form: 'myBarangayCaseTemplate/editForm',
            isLoading: 'myBarangayCaseTemplate/isLoading',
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
    },

    methods:
    {
        addContent(value)
        {
            let content = `{{${value}}}`;

            this.insertTextAtCaret(content);
        },

        insertTextAtCaret(text) {
            let selection = window.getSelection();
            let range = selection.getRangeAt(0);
            range.deleteContents();
            let node = document.createTextNode(text);
            range.insertNode(node);

            for(let position = 0; position != text.length; position++)
            {
                selection.modify("move", "right", "character");
            };
        },

        hasError(name = null)
        {
            return this.$parent.hasError(name);
        },
    },
}
</script>