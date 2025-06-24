<template>
    <div class="ap-animate ap-animate-fade-in ap-padding-small">
        <ap-grid :gutter="'small'">
            <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            BLOTTER NO:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-text-bold ap-margin-remove"
                            v-if="!isLoading('show')">
                            {{blotter.blotter_no}}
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
                            {{blotterDate}}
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
                            {{blotter.complainant}}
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
                            {{blotter.respondent}}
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
                            <span v-if="blotter.remarks">
                                {{blotter.remarks}}
                            </span>
                            <span v-else
                                class="ap-text-italic">
                                No remarks yet
                            </span>
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <p class="ap-text-bold ap-text-primary ap-margin-top">
                    INCIDENT REPORT
                </p>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            TYPE OF INCIDENT
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-text-bold ap-margin-remove"
                            v-if="!isLoading('show')">
                            {{blotter.incident_type}}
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
                            PLACE OF INCIDENT
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-text-bold ap-margin-remove"
                            v-if="!isLoading('show')">
                            {{blotter.incident_place}}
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
                            DATE OF INCIDENT
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-text-bold ap-margin-remove"
                            v-if="!isLoading('show')">
                            {{incidentDate}}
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
                            TIME OF INCIDENT
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-text-bold ap-margin-remove"
                            v-if="!isLoading('show')">
                            {{incidentTime}}
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

            </div>
            <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                <p class="ap-margin-remove ap-text-bold ap-text-primary">
                    NARRATIVE OF THE INCIDENT
                </p>

                <div class="ap-margin-top"
                    v-if="!isLoading('show')">
                    <div
                        style="white-space: pre-wrap;"
                        v-html="blotter.incident_narrative">
                    </div>
                </div>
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
                    <ap-placeholder
                        class="ap-margin-xsmall-top"
                        :size="'medium'" />
                    <ap-placeholder
                        class="ap-margin-xsmall-top"
                        :size="'medium'" />
                </div>

                <p class="ap-margin-top ap-text-bold ap-text-primary">
                    RESOLUTION OF THE INCIDENT
                </p>

                <div class="ap-margin-top"
                    v-if="!isLoading('show')">
                    <div
                        v-if="blotter.incident_resolution"
                        style="white-space: pre-wrap;"
                        v-html="blotter.incident_resolution">
                    </div>
                    <p v-else
                        class="ap-text-italic">
                        No resolution yet
                    </p>
                </div>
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
                    <ap-placeholder
                        class="ap-margin-xsmall-top"
                        :size="'medium'" />
                    <ap-placeholder
                        class="ap-margin-xsmall-top"
                        :size="'medium'" />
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
            blotter: 'appBlotter/selected',
            isLoading: 'appBlotter/isLoading',
        }),

        blotterDate()
        {
            return Dater.format(this.blotter.blotter_date);
        },

        incidentDate()
        {
            return Dater.format(this.blotter.incident_date);
        },

        incidentTime()
        {
            return Dater.formatTime(this.blotter.incident_time);
        },
    },
};
</script>