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