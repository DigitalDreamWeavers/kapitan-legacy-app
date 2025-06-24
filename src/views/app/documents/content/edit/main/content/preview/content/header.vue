<template>
    <div class="ap-text-center">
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
                    {{barangay.city_name}}
                </h5>
                <h5 class="ap-text-bold ap-margin-remove">
                    BARANGAY {{barangay.barangay_name}}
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
</template>

<script>
import { mapGetters } from 'vuex';

export default 
{
    computed:
    {
        ...mapGetters({
            form: 'appDocument/editForm',
            isLoading: 'appDocument/isLoading',
        }),

        barangay()
        {
            return this.form.barangay;
        },
    },
}
</script>