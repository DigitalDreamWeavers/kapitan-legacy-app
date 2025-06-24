<template>
    <div class="ap-animate ap-animate-fade-in">
        <ap-grid>
            <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                <div>
                    <p class="ap-text-bold ap-text-primary">
                        TITLE & SUBTITLE INPUTS OF THE DOCUMENT
                    </p>

                    <div class="ap-margin-small-top">
                        <ul class="ap-list ap-list-small">
                            <li>
                                <div class="ap-card ap-card-body ap-card-default ap-padding-small">
                                    <small class="ap-text-bold">
                                        TITLE
                                    </small>
                                    <p v-if="!isLoading('show')">
                                        <span v-if="content.title">
                                            {{content.title}}
                                        </span>
                                        <span class="ap-text-italic" v-else>
                                            No default value
                                        </span>
                                    </p>
                                    <ap-placeholder
                                        v-else
                                        :size="'medium'" />
                                </div>
                            </li>
                            <li>
                                <div class="ap-card ap-card-body ap-card-default ap-padding-small">
                                    <small class="ap-text-bold">
                                        SUBTITLE
                                    </small>
                                    <p v-if="!isLoading('show')">
                                        <span v-if="content.subtitle">
                                            {{content.subtitle}}
                                        </span>
                                        <span class="ap-text-italic" v-else>
                                            No default value
                                        </span>
                                    </p>
                                    <ap-placeholder
                                        v-else
                                        :size="'medium'" />
                                </div>
                            </li>
                        </ul>
                    </div>

                </div>

                <div class="ap-margin-top">
                    <p class="ap-text-bold ap-text-primary">
                        WORD/PHRASE INPUTS OF THE DOCUMENT
                    </p>
                    <div v-if="!isLoading('show')">
                        <div v-if="inputs.length">
                            <ul class="ap-list ap-list-small">
                                <li
                                    v-for="(input, index) in inputs"
                                    :key="index">
                                    <div class="ap-card ap-card-body ap-card-default ap-padding-small">
                                        <small class="ap-text-bold">
                                            {{input.label.toUpperCase()}}
                                        </small>
                                        <p>
                                            <span v-if="input.value">
                                                {{input.value}}
                                            </span>
                                            <span class="ap-text-italic" v-else>
                                                No default value
                                            </span>
                                        </p>
                                    </div>
                                    
                                </li>
                            </ul>
                        </div>
                        <div class="ap-margin-top" v-else>
                            <p class="ap-text-italic">No word/phrase inputs</p>
                        </div>
                    </div>
                    <div v-else>
                        <ap-placeholder
                            class="ap-margin-xsmall-top"
                            :size="'medium'" />
                        <ap-placeholder
                            class="ap-margin-xsmall-top"
                            :size="'medium'" />
                    </div>
                </div>

                <div class="ap-margin-top">
                    <p class="ap-text-bold ap-text-primary">
                        TABLE INPUTS OF THE DOCUMENT
                    </p>
                    <div v-if="!isLoading('show')">
                        <div v-if="tables.length">
                            <ul class="ap-list ap-list-small">
                                <li
                                    v-for="(table, index) in tables"
                                    :key="index">

                                    <div class="ap-card ap-card-body ap-card-default ap-padding-small">
                                        <small class="ap-text-bold">
                                            {{table.label.toUpperCase()}}
                                        </small>

                                        <div class="ap-margin-top"
                                            v-if="table.fields.length">
                                            <table border="1" class="ap-table ap-table-divider ap-table-small">
                                                <tr>
                                                    <td v-for="(field, fIndex) in table.fields"
                                                        :key="fIndex"
                                                        style="font-size: 9px;">
                                                        <small class="ap-text-bold ap-margin-small-left">
                                                            {{field.label}}
                                                        </small>
                                                    </td>
                                                </tr>
                                            </table>
                                        </div>
                                        <div class="ap-margin-small-top"
                                            v-else>
                                            <p class="ap-text-italic">
                                                No fields yet
                                            </p>
                                        </div>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <div class="ap-margin-top" v-else>
                            <p class="ap-text-italic">No table inputs</p>
                        </div>
                    </div>
                    <div v-else>
                        <ap-placeholder
                            class="ap-margin-xsmall-top"
                            :size="'medium'" />
                        <ap-placeholder
                            class="ap-margin-xsmall-top"
                            :size="'medium'" />
                    </div>
                </div>

                <div class="ap-margin-top">

                    <p class="ap-text-bold ap-text-primary ap-margin-top">
                        DOCUMENT SETTINGS
                    </p>

                    <p v-if="!isLoading('show')">
                        <i class="lni lni-checkmark ap-margin-right ap-text-success" v-show="options.show_case_full_header"></i>
                        <i class="lni lni-close ap-margin-right ap-text-danger" v-show="!options.show_case_full_header"></i>
                        SHOW CASE FULL HEADER
                    </p>
                    <ap-placeholder
                        class="ap-margin-top"
                        v-else
                        :size="'small'" />

                    <p class="ap-text-bold ap-text-primary ap-margin-top">
                        COMMITTEE SETTINGS
                    </p>

                    <p v-if="!isLoading('show')">
                        <i class="lni lni-checkmark ap-margin-right ap-text-success" v-show="options.show_punong_barangay"></i>
                        <i class="lni lni-close ap-margin-right ap-text-danger" v-show="!options.show_punong_barangay"></i>
                        SHOW PUNONG BARANGAY
                    </p>
                    <ap-placeholder
                        class="ap-margin-top"
                        v-else
                        :size="'small'" />

                    <p v-if="!isLoading('show')">
                        <i class="lni lni-checkmark ap-margin-right ap-text-success" v-show="options.show_barangay_secretary"></i>
                        <i class="lni lni-close ap-margin-right ap-text-danger" v-show="!options.show_barangay_secretary"></i>
                        SHOW BARANGAY SECRETARY
                    </p>
                    <ap-placeholder
                        v-else
                        :size="'small'" />

                    <p v-if="!isLoading('show')">
                        <i class="lni lni-checkmark ap-margin-right ap-text-success" v-show="options.show_lupon_chairman"></i>
                        <i class="lni lni-close ap-margin-right ap-text-danger" v-show="!options.show_lupon_chairman"></i>
                        SHOW LUPON CHAIRMAN
                    </p>
                    <ap-placeholder
                        v-else
                        :size="'small'" />

                    <p v-if="!isLoading('show')">
                        <i class="lni lni-checkmark ap-margin-right ap-text-success" v-show="options.show_lupon_secretary"></i>
                        <i class="lni lni-close ap-margin-right ap-text-danger" v-show="!options.show_lupon_secretary"></i>
                        SHOW LUPON SECRETARY
                    </p>
                    <ap-placeholder
                        v-else
                        :size="'small'" />

                    <p v-if="!isLoading('show')">
                        <i class="lni lni-checkmark ap-margin-right ap-text-success" v-show="options.show_pangkat_chairman"></i>
                        <i class="lni lni-close ap-margin-right ap-text-danger" v-show="!options.show_pangkat_chairman"></i>
                        SHOW PANGKAT CHAIRMAN
                    </p>
                    <ap-placeholder
                        v-else
                        :size="'small'" />

                    <p v-if="!isLoading('show')">
                        <i class="lni lni-checkmark ap-margin-right ap-text-success" v-show="options.show_pangkat_secretary"></i>
                        <i class="lni lni-close ap-margin-right ap-text-danger" v-show="!options.show_pangkat_secretary"></i>
                        SHOW PANGKAT SECRETARY
                    </p>
                    <ap-placeholder
                        v-else
                        :size="'small'" />

                    <p v-if="!isLoading('show')">
                        <i class="lni lni-checkmark ap-margin-right ap-text-success" v-show="options.show_pangkat_member"></i>
                        <i class="lni lni-close ap-margin-right ap-text-danger" v-show="!options.show_pangkat_member"></i>
                        SHOW PANGKAT MEMBER
                    </p>
                    <ap-placeholder
                        v-else
                        :size="'small'" />

                    <p v-if="!isLoading('show')">
                        <i class="lni lni-checkmark ap-margin-right ap-text-success" v-show="options.show_warrant_officer"></i>
                        <i class="lni lni-close ap-margin-right ap-text-danger" v-show="!options.show_warrant_officer"></i>
                        SHOW WARRANT OFFICER
                    </p>
                    <ap-placeholder
                        v-else
                        :size="'small'" />
                </div>
            </div>
            <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                <p class="ap-text-bold ap-text-primary">
                    CONTENT OF DOCUMENT
                </p>

                <div class="ap-margin-small-top">

                    <div v-if="!isLoading('show')"
                        v-html="content.body"></div>
                    <div v-else>
                        <ap-placeholder
                            class="ap-margin-xsmall-top"
                            :size="'medium'" />
                        <ap-placeholder
                            class="ap-margin-xsmall-top"
                            :size="'medium'" />
                        <ap-placeholder
                            class="ap-margin-xsmall-top"
                            :size="'medium'" />
                    </div>
                </div>

                

            </div>
        </ap-grid>
    </div>
</template>

<script>
import { mapGetters } from 'vuex';

import { Dater } from '@/utils';

export default
{
    computed:
    {
        ...mapGetters({
            caseTemplate: 'myBarangayCaseTemplate/selected',
            isLoading: 'myBarangayCaseTemplate/isLoading',
        }),

        content()
        {
            return this.caseTemplate.content;
        },

        options()
        {
            return this.caseTemplate.options;
        },

        inputs()
        {
            return this.caseTemplate.inputs;
        },

        tables()
        {
            return this.caseTemplate.tables;
        },
    },

    methods:
    {
        openModal(name)
        {
            this.$parent.toggleModal(name, true);
        },
    },
};
</script>