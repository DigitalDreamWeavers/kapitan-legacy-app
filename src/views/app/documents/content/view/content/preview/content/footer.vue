<template>
    <div class="ap-margin-top ap-text-center">
        <hr>

        <div>
            <small>
                {{barangay.address}}
            </small>
        </div>
        <div>
            <small>
                Contact No: {{barangay.contact_no}}
            </small>
        </div>
        <div>
            <small>
                &copy; Barangay Comprehensive Management Platform
            </small>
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