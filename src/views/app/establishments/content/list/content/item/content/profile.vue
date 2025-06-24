<template>
    <div class="ap-margin-top">

        <ap-grid :gutter="'small'">
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                <p class="ap-text-bold ap-text-primary">
                    BUSINESS INFORMATION
                </p>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            NAME:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-text-bold ap-margin-remove">
                            {{establishment.name}}
                        </p>
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            TYPE:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-text-bold ap-margin-remove">
                            {{establishment.type}}
                        </p>
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            PUROK/SITIO
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-margin-remove">
                            <span class="ap-text-bold"
                                v-if="establishment.purok">
                                {{establishment.purok.name}}
                            </span>
                            <span class="ap-text-italic"
                                v-else>
                                NOT INDICATED
                            </span>
                        </p>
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
                        <p class="ap-margin-remove">
                            <span class="ap-text-bold"
                                v-if="establishment.street">
                                {{establishment.street.name}}
                            </span>
                            <span class="ap-text-italic"
                                v-else>
                                NOT INDICATED
                            </span>
                        </p>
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
                        <p class="ap-margin-remove">
                            <span class="ap-text-bold"
                                v-if="establishment.address">
                                {{establishment.address}}
                            </span>
                            <span class="ap-text-italic"
                                v-else>
                                NOT INDICATED
                            </span>
                        </p>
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
                        <p class="ap-margin-remove">
                            <span class="ap-text-bold"
                                v-if="establishment.contact_no">
                                {{establishment.contact_no}}
                            </span>
                            <span class="ap-text-italic"
                                v-else>
                                NOT INDICATED
                            </span>
                        </p>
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
                        <p class="ap-margin-remove">
                            <span class="ap-text-bold"
                                v-if="establishment.email">
                                {{establishment.email}}
                            </span>
                            <span class="ap-text-italic"
                                v-else>
                                NOT INDICATED
                            </span>
                        </p>
                    </div>
                </ap-grid>
            </div>
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                <p class="ap-text-bold ap-text-primary">
                    OWNER INFORMATION
                </p>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            NAME:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-margin-remove">
                            <span class="ap-text-bold"
                                v-if="establishment.owner_name">
                                {{establishment.owner_name}}
                            </span>
                            <span class="ap-text-italic"
                                v-else>
                                NOT INDICATED
                            </span>
                        </p>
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
                        <p class="ap-margin-remove">
                            <span class="ap-text-bold"
                                v-if="establishment.owner_contact_no">
                                {{establishment.owner_contact_no}}
                            </span>
                            <span class="ap-text-italic"
                                v-else>
                                NOT INDICATED
                            </span>
                        </p>
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            E-MAIL
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-margin-remove">
                            <span class="ap-text-bold"
                                v-if="establishment.owner_email">
                                {{establishment.owner_email}}
                            </span>
                            <span class="ap-text-italic"
                                v-else>
                                NOT INDICATED
                            </span>
                        </p>
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            CURRENT ADDRESS
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-margin-remove">
                            <span class="ap-text-bold"
                                v-if="establishment.owner_address">
                                {{establishment.owner_address}}
                            </span>
                            <span class="ap-text-italic"
                                v-else>
                                NOT INDICATED
                            </span>
                        </p>
                    </div>
                </ap-grid>
            </div>
        </ap-grid>

    </div>
</template>

<script>
import { mapGetters } from 'vuex';

export default
{
    computed:
    {
        ...mapGetters({
            establishment: 'appEstablishment/selected'
        }),
    },

};
</script>
