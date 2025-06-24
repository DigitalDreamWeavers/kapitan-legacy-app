<template>
    <div id="app">

        <div class="wrapper"
            :class="wrapperClass"
            v-if="!isLoading('user')">

            <app-sidebar />

            <app-header />

            <div class="page-wrapper">
                <div class="page-content">

                    <app-content-title />

                    <router-view />

                </div>
            </div>

            <div class="overlay toggle-icon"
                @click="closeSidebar()">
            </div>

            <app-footer />

        </div>

        <div class="ap-splashscreen"
            v-else>
            <img class="ap-splashscreen-logo" :src="loadingLogo">
        </div>

        
        <theme-switcher />
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import { Storage } from '@/utils';

import AppSidebar from '@/views/layouts/sidebar';
import AppHeader from '@/views/layouts/header';
import AppFooter from '@/views/layouts/footer';
import AppContentTitle from '@/views/layouts/content-title';
import ThemeSwitcher from '@/views/layouts/switcher';

import SigninComponent from '@/views/auth/signin';

export default
{
    components:
    {
        AppSidebar,
        AppHeader,
        AppFooter,
        AppContentTitle,
        ThemeSwitcher,
        SigninComponent,
    },

    data()
    {
        return {
            isLoggedIn: false,
        };
    },

    computed:
    {
        ...mapGetters({
            accessUser: 'auth/accessUser',
            isLoading: 'auth/isLoading',
            isActive: 'auth/isActive',
            sidebar: 'layout/sidebar'
        }),

        wrapperClass()
        {
            let classes = '';

            if (this.sidebar('hovered')) classes = ' sidebar-hovered ';

            if (this.sidebar('toggled')) classes += ' toggled ';

            return classes;
        },

        isBarangay()
        {
            return this.accessUser.account_type.id == 2;
        },

        loadingLogo()
        {
            if (Storage.get('kptnph_loading_screen'))
            {
                return Storage.get('kptnph_loading_screen');
            }
            else
            {
                return '/static/favicon.ico';
            }
        },
    },

    methods:
    {
        ...mapActions({
            setSidebar: 'layout/setSidebar',
        }),

        closeSidebar()
        {
            this.setSidebar({
                name: 'toggled',
                bool: false
            });
        },

        initializeTitleFavicon()
        {
            let logo = Storage.get('kptnph_loading_screen');

            if (logo)
            {
                document.getElementById('ap-favicon').setAttribute('href', logo);
            }
        },
    },
};
</script>

<style lang="scss">
    @import "./scss/app";
</style>
