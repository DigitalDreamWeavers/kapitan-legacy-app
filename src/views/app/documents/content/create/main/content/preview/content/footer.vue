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
                &copy; Barangay Comprehensive Management Platforms | {{barangay.barangay_name}}
            </small>
        </div>
        <div v-if="barangay.barangay_name == 'SANTA RITA'">
        <div class="ap-header" 
            style="display: flex; padding-top: 50px; background-image: url('/static/assets/images/santa-rita/Frame1.png'); background-size: 100% 100%; background-repeat: no-repeat; height: 150px; -webkit-print-color-adjust: exact; print-color-adjust: exact;">
         <hr>
        </div>
    </div>
    </div>
    
</template>

<script>
export default 
{
    computed:
    {
        barangay()
        {
            return this.$parent.$parent.$data.barangay;
        },
    },

    mounted()
    {
        console.log('Barangay Data:', this.barangay);
        console.log('Barangay Name:', this.barangay.barangay_name);
        console.log('Barangay ID:', this.barangay.id);
    },
}
</script>