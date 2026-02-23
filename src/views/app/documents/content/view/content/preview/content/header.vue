<template>
    <div>
        <div v-if="barangay.barangay.name == 'SANTA RITA'">
            <!-- Santa Rita custom design -->
            <div class="ap-header" 
                style="display: flex; padding-top: 50px; background-image: url('/static/assets/images/santa-rita/header-2026.png'); background-size: 100% 100%; background-repeat: no-repeat; height: 200px; -webkit-print-color-adjust: exact; print-color-adjust: exact;">
                <table width="100%" style="border-collapse: collapse;">
                    <tr>
                        <!-- Left: Logos -->
                        <td width="40%" style="text-align: center; vertical-align: middle; padding-left: 10px;">
                            <img :src="barangay.barangay_logo" height="95" width="95" style="display:inline-block; margin-right: 10px; vertical-align: middle;">
                            <img :src="barangay.city_logo" height="95" width="95" style="display:inline-block; vertical-align: middle;">
                        </td>
                        
                        <!-- Center: Titles -->
                        <td width="35%" style="padding-left: 10px; vertical-align: middle; font-family: 'ArialRegular', sans-serif; color: #000;">
                            <div style="font-size: 16px; font-weight: bold; line-height: 1.1; letter-spacing: 0.5px;">REPUBLIC OF THE PHILIPPINES</div>
                            <div style="font-size: 16px; font-weight: bold; line-height: 1.1; letter-spacing: 0.5px;">CITY OF OLONGAPO</div>
                            <div style="font-size: 28px; line-height: 1.1; font-weight: bold; font-family: 'BebasNeueRegular', sans-serif; margin: 2px 0;">BARANGAY STA. RITA</div>
                            <div style="font-size: 14px; line-height: 1.1;">Horseshoe Drive, Sta. Rita, Olongapo City</div>
                        </td>

                        <!-- Right: Contact -->
                        <td width="25%" style="padding-right: 15px; text-align: right; vertical-align: top; font-family: 'ArialRegular', sans-serif;">
                            <div style="font-size: 10px; font-weight: bold; line-height: 1.2;">LANDLINE # - 047 222 9225</div>
                            <div style="font-size: 10px; font-weight: bold; line-height: 1.2;">FRADRHU HOTLINE - 0931 833 0840</div>
                            <div style="font-size: 10px; font-weight: bold; line-height: 1.2;">BPAT HOTLINE - 0981 602 2965</div>
                            <div style="font-size: 10px; font-weight: bold; line-height: 1.2;">PNP STATION 5 - 047 222 0402/ 0998 967 3329</div>
                            <div style="font-size: 10px; font-weight: bold; line-height: 1.2;">FB PAGE - BARANGAY STA. RITA - OLONGAPO</div>
                            <div style="font-size: 10px; font-weight: bold; line-height: 1.2;">EMAIL - barangaystarita2023@gmail.com</div>

                        </td>
                    </tr>
                </table>
            </div>

            <div style="text-align: center; margin: 10px 0px;">
                <div class="ap-header-office" style="font-family: 'BebasNeueProBoldItalic', sans-serif; font-size: 34px; font-weight: bold; text-decoration: underline; letter-spacing: 1px; color: #000; display: inline-block;">
                    OFFICE OF THE PUNONG BARANGAY
                </div>
            </div>
        </div>
        <div v-else class="ap-text-center">
            <ap-grid :gutter="'small'"
                class="ap-flex-middle">
                <div class="ap-width-1-1@s ap-width-1-5@m ap-width-1-5@l">
                    <ap-avatar
                        :shape="'circle'"
                        :src="barangay.barangay_logo"
                        :label="'BL'"
                        :size="'large'" />
                </div>
                <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                    <h5 class="ap-text-bold ap-margin-remove">
                        REPUBLIC OF THE PHILIPPINES
                    </h5>
                    <h5 class="ap-text-bold ap-margin-remove">
                        {{barangay.city.name}}
                    </h5>
                    <h5 class="ap-text-bold ap-margin-remove">
                        BARANGAY {{barangay.barangay.name}}
                    </h5>
                    <h4 class="ap-text-bold ap-margin-xsmall-top">
                        OFFICE OF THE PUNONG BARANGAY
                    </h4>
                </div>
                <div class="ap-width-1-1@s ap-width-1-5@m ap-width-1-5@l">
                    <ap-avatar
                        :shape="'circle'"
                        :src="barangay.city_logo"
                        :label="'BL'"
                        :size="'large'" />
                </div>
            </ap-grid>

            <hr>
        </div>
    </div>
</template>

<script>
import { mapGetters } from 'vuex';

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
    },
}
</script>