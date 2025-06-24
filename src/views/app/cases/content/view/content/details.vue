<template>
    <div class="ap-animate ap-animate-fade-in ap-padding-small">
        <ap-grid :gutter="'small'">
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            CASE NO:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-text-bold ap-margin-remove"
                            v-if="!isLoading('show')">
                            {{brgyCase.case_no}}
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            CASE FOR
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-text-bold ap-margin-remove"
                            v-if="!isLoading('show')">
                            {{brgyCase.case_type}}
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            NATURE OF CASE
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-text-bold ap-margin-remove"
                            v-if="!isLoading('show')">
                            {{brgyCase.nature_of_case}}
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            DATE FILED:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-text-bold ap-margin-remove"
                            v-if="!isLoading('show')">
                            {{caseFiledDate}}
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            CASE LEVEL:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-text-bold ap-margin-remove"
                            v-if="!isLoading('show')">
                            {{brgyCase.case_level}}
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            COMPLAINANT:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-text-bold ap-margin-remove"
                            v-if="!isLoading('show')">
                            {{brgyCase.complainant}}
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            RESPONDENT:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-text-bold ap-margin-remove"
                            v-if="!isLoading('show')">
                            {{brgyCase.respondent}}
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>
                
            </div>
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            ACTION TAKEN:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-text-bold ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span v-if="brgyCase.action_taken">
                                {{brgyCase.action_taken}}
                            </span>
                            <span v-else
                                class="ap-text-italic">
                                NOT INDICATED
                            </span>
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            STATUS OF COMPLIANCE:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-text-bold ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span v-if="brgyCase.status_of_compliance">
                                {{brgyCase.status_of_compliance}}
                            </span>
                            <span v-else
                                class="ap-text-italic">
                                NOT INDICATED
                            </span>
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            REMARKS:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-text-bold ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span v-if="brgyCase.remarks">
                                {{brgyCase.remarks}}
                            </span>
                            <span v-else
                                class="ap-text-italic">
                                NOT INDICATED
                            </span>
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            INITIAL CONFRONTATION DATE:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-text-bold ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span v-if="brgyCase.initial_confrontation_date">
                                {{initialConfrontationDate}}
                            </span>
                            <span v-else
                                class="ap-text-italic">
                                NOT INDICATED
                            </span>
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            SETTLEMENT OR AWARD DATE:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-text-bold ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span v-if="brgyCase.settlement_or_award_date">
                                {{settlementOrAwardDate}}
                            </span>
                            <span v-else
                                class="ap-text-italic">
                                NOT INDICATED
                            </span>
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            EXECUTION OF SETTLEMENT OR AWARD DATE:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-text-bold ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span v-if="brgyCase.execution_of_settlement_or_award_date">
                                {{executionOfSettlementOrAwardDate}}
                            </span>
                            <span v-else
                                class="ap-text-italic">
                                NOT INDICATED
                            </span>
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>
                
            </div>
        </ap-grid>
        <div>
            <p class="ap-text-bold">
                MAIN POINT OF AGREEMENT
            </p>

            <div
                v-if="!isLoading('show')">
                <div
                    class="ap-margin-top"
                    style="white-space: pre-wrap;"
                    v-if="brgyCase.main_point_of_agreement"
                    v-html="brgyCase.main_point_of_agreement">
                </div>
                <p class="ap-text-italic"
                    v-else>
                    NOT INDICATED
                </p>
            </div>
            <div v-else>
                <ap-placeholder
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
</template>

<script>
import { mapGetters } from 'vuex';

import { Dater } from '@/utils';

export default
{
    computed:
    {
        ...mapGetters({
            brgyCase: 'appCase/selected',
            isLoading: 'appCase/isLoading',
        }),

        caseFiledDate()
        {
            return Dater.format(this.brgyCase.case_filed_date);
        },

        initialConfrontationDate()
        {
            return Dater.format(this.brgyCase.initial_confrontation_date);
        },

        settlementOrAwardDate()
        {
            return Dater.format(this.brgyCase.settlement_or_award_date);
        },

        executionOfSettlementOrAwardDate()
        {
            return Dater.format(this.brgyCase.execution_of_settlement_or_award_date);
        },
    },
};
</script>