<template>
    <div>
        <div class="ap-padding-small"
            style="border: 1px solid black;"
            :style="{
                'background': document.view.sidebar_background_color ? document.view.sidebar_background_color : '#FFFFF'
            }">
            
            <div class="ap-text-center">
                <p class="ap-text-bold ap-margin-remove">
                    BARANGAY OFFICIALS
                </p>
                <small class="ap-text-bold">
                    {{barangay.start_term}}~{{barangay.end_term}}
                </small>
            </div>

            <div class="ap-text-center ap-text-spacing-reduce"
                v-for="(official, index) in officials"
                :key="index">

                <div class="ap-margin-top"
                    v-show="official.show_certificate_photo">
                    <ap-avatar
                        :shape="'default'"
                        :size="'medium'"
                        :src="official.photo"
                        :label="'OFF'" />
                </div>
                
                <div class="ap-margin-small-top">

                    <p v-if="!index"
                        class="ap-text-bold ap-margin-remove"
                        style="font-size: 14px; line-height: 12px;">
                        {{official.prefix.toUpperCase()}} {{official.name.toUpperCase()}}
                    </p>
                    <p v-else
                        class="ap-text-bold ap-margin-remove"
                        style="font-size: 12px; line-height: 11px;">
                        {{official.prefix.toUpperCase()}} {{official.name.toUpperCase()}}
                    </p>

                    <small v-show="official.show_certificate_position"
                        style="font-weight: 600; font-size: 11px;">
                        {{official.position.name.toUpperCase()}}
                    </small>
                    <div v-show="official.show_certificate_committees"
                        style="line-height: 10px;">
                        <div
                            v-for="(committee, index) in official.committees"
                            :key="index">
                            <small style="font-size: 9px;">
                                {{committee}}
                            </small>
                        </div>
                    </div>
                    
                </div>
            </div>
        </div>

        <div class="ap-margin-top ap-text-spacing-reduce">

            <ap-grid :gutter="'small'"
                v-if="document.options.with_issuance_date">
                <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                    <small style="font-size: 10px;">
                        DATE ISSUED: 
                    </small>
                </div>
                <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l ap-text-right">
                    <small class="ap-text-bold"
                        style="font-size: 10px;">
                        {{issuanceDate.toUpperCase()}}
                    </small>
                </div>
            </ap-grid>
            <ap-grid :gutter="'small'"
                class="ap-margin-remove-top"
                v-if="document.options.with_expiration_date">
                <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                    <small style="font-size: 10px;">
                        VALID UNTIL:
                    </small>
                </div>
                <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l ap-text-right">
                    <small class="ap-text-bold"
                        style="font-size: 10px;">
                        {{expirationDate.toUpperCase()}}
                    </small>
                </div>
            </ap-grid>

            <div class="ap-margin-top ap-text-center"
                v-show="document.options.with_qr_code">
                <small class="ap-text-bold ap-text-italic">
                    SCAN TO VERIFY
                </small>
            </div>

            <div class="ap-margin-top ap-text-center"
                v-show="document.options.with_qr_code">
                        
                <div style="width: 120px; height: 120px; background-color: #ececec; border: 2px solid black; margin: auto;">
                    <small>
                        QR CODE
                    </small>
                </div>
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
            document: 'appDocument/selected',
            isLoading: 'appDocument/isLoading',
        }),

        barangay()
        {
            return this.document.barangay;
        },

        officials()
        {
            return this.barangay.officials;
        },

        issuanceDate()
        {
            if (this.document.content.issuance_date)
                return Dater.format(this.document.content.issuance_date, 'F d, Y');

            return 'ISSUANCE DATE';
        },

        expirationDate()
        {
            if (this.document.content.expiration_date)
                return Dater.format(this.document.content.expiration_date, 'F d, Y');

            return 'EXPIRATION DATE';
        },
    },
}
</script>
