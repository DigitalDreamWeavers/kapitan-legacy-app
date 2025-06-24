<template>
    <footer class="page-footer">
        <p class="mb-0 ap-text-bold ap-text-italic" style="font-size: 12px;"
            v-show="isBarangay && isKabataan && isBrgyCastillejos">
            Project by Hon. Jhan Airel Matin L. Roxas
        </p>
        <p class="mb-0" style="font-size: 11px;">© 2015 - {{currentYear}} All Rights Reserved &middot; Developed and Maintained by Velcro Tech Philippines Inc.</p>
        <p class="mb-0" style="font-size: 10px;">{{appName}} {{appVersion}}</p>
    </footer>
</template>

<script>
import { mapGetters } from 'vuex';

export default
{
    computed:
    {
        ...mapGetters({
            accessUser: 'auth/accessUser',
        }),

        appName()
        {
            return process.env.APP_NAME;
        },

        appVersion()
        {
            return process.env.APP_VERSION;
        },

        currentYear()
        {
            let date = new Date();

            return date.getFullYear();
        },

        isBarangay()
        {
            return this.accessUser.account_type.id == 2;
        },

        isKabataan()
        {
            return process.env.APP_DOMAIN_REGISTRATION == 2;
        },

        isBrgyCastillejos()
        {
            return this.accessUser.barangay_profile.barangay.city_code == '037104';
        }
    },
};
</script>
