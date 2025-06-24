<template>
    <div class="ap-animate ap-animate-fade-in ap-padding-small">
        <ap-grid :gutter="'small'">
            <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            BUSINESS NAME:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-text-bold ap-margin-remove"
                            v-if="!isLoading('show')">
                            {{establishment.name}}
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
                            BUSINESS TYPE
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-text-bold ap-margin-remove"
                            v-if="!isLoading('show')">
                            {{establishment.type}}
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
                            CONTACT INFO:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-text-bold ap-margin-remove"
                            v-if="!isLoading('show')">
                            {{establishment.contact_no}}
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
                            E-MAIL:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span class="ap-text-bold"
                                v-if="establishment.email">
                                {{establishment.email}}
                            </span>
                            <span class="ap-text-italic"
                                v-else>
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
                            PUROK
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span class="ap-text-bold"
                                v-if="establishment.purok">
                                {{establishment.purok.name}}
                            </span>
                            <span class="ap-text-italic"
                                v-else>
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
                            STREET
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class=" ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span class="ap-text-bold"
                                v-if="establishment.street">
                                {{establishment.street.name}}
                            </span>
                            <span class="ap-text-italic"
                                v-else>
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
                            EXACT ADDRESS
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span class="ap-text-bold"
                                v-if="establishment.address">
                                {{establishment.address.toUpperCase()}}
                            </span>
                            <span class="ap-text-italic"
                                v-else>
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
            <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                <p class="ap-text-bold ap-text-primary">
                    OWNER INFORMATION
                </p>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            COMPLETE NAME:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="p-margin-remove"
                            v-if="!isLoading('show')">
                            <span class="ap-text-bold"
                                v-if="establishment.owner_name">
                                {{establishment.owner_name}}
                            </span>
                            <span class="ap-text-italic"
                                v-else>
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
                            CONTACT NO:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span class="ap-text-bold"
                                v-if="establishment.owner_contact_no">
                                {{establishment.owner_contact_no}}
                            </span>
                            <span class="ap-text-italic"
                                v-else>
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
                            E-MAIL:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span class="ap-text-bold"
                                v-if="establishment.owner_email">
                                {{establishment.owner_email}}
                            </span>
                            <span class="ap-text-italic"
                                v-else>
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
                            ADDRESS:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span class="ap-text-bold"
                                v-if="establishment.owner_address">
                                {{establishment.owner_address}}
                            </span>
                            <span class="ap-text-italic"
                                v-else>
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

        <hr class="ap-margin-medium-top ap-margin-medium-bottom">

        <attachments-component />
    </div>
</template>

<script>
import { mapGetters } from 'vuex';

import AttachmentsComponent from '../attachments';

export default
{
    components:
    {
        AttachmentsComponent
    },

    computed:
    {
        ...mapGetters({
            establishment: 'appEstablishment/selected',
            isLoading: 'appEstablishment/isLoading',
        }),
    },
};
</script>
