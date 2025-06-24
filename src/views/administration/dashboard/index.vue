<template>
    <div class="ap-animate ap-animate-fade-in">

        <ap-grid :gutter="'small'">
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">

                <barangays-component />

                <sms-service-summary-component />

                <billings-summary-component />

                <billings-component />
            </div>

            <div class="ap-width-1-1@s ap-width-2-3@m ap-width-2-3@l">

                <constituents-component />

                <ap-grid :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">

                        <sms-component />
                        
                    </div>

                    <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">

                        <server-component />
                        
                    </div>
                </ap-grid>

               

            </div>
        </ap-grid>
        
    </div>
</template>

<script>
import BarangaysComponent from './content/summary/barangays';
import SmsServiceSummaryComponent from './content/summary/sms-service';
import BillingsSummaryComponent from './content/summary/billings';
import ConstituentsComponent from './content/summary/constituents';
import BillingsComponent from './content/billings';
import ServerComponent from './content/server';
import SmsComponent from './content/sms';

export default
{
    name: 'Dashboard',

    components:
    {
        BarangaysComponent,
        SmsServiceSummaryComponent,
        BillingsSummaryComponent,
        ConstituentsComponent,
        BillingsComponent,
        ServerComponent,
        SmsComponent,
    },
};
</script>
