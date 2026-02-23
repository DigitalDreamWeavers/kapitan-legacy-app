<template>
    <div class="sidebar-wrapper"
        @mouseover="hover(true)"
        @mouseleave="hover(false)">
        
        <div class="simplebar-height-auto-observer-wrapper">
            <div class="simplebar-height-auto-observer"></div>
        </div>

        <div class="simplebar-mask">
            <div class="simplebar-offset" style="right: 0px; bottom: 0px;">
                <div class="simplebar-content-wrapper" style="height: 100%; overflow: scroll;">
                    <div class="simplebar-content mm-active" style="padding: 0px;">
                        <div class="sidebar-header">
                            <div v-if="isBarangay && barangayLogo">
                                <img :src="barangayLogo" class="logo-icon" alt="logo icon">
                            </div>
                            <div v-else>
                                <img src="/static/assets/images/logo/bcmp-logo.png" class="logo-icon" alt="logo icon">
                            </div>

                            <div v-if="isBarangay && barangayLogo">
                                <h4 class="logo-text">BRGY {{barangayName}}</h4>
                            </div>
                            <div v-else>
                                <h4 class="logo-text">BCMP</h4>
                            </div>

                            <div class="toggle-icon ms-auto"
                                @click="toggle()">
                                <i class='bx bx-menu'></i>
                            </div>
                        </div>
                        <!--navigation-->
                        <ul class="metismenu" id="menu">
                            <li class="menu-label"
                                v-show="barangayStatus"
                                v-permit:access="[
                                    'app-residents',
                                    'app-establishments',
                                    'app-buildings',
                                    'app-documents'
                                ]">
                                CONSTITUENTS
                            </li>

                            <router-link
                                v-show="barangayStatus"
                                v-permit:access="'app-residents'"
                                tag="li"
                                to="/residents">
                                <a>
                                    <div class="parent-icon"><i class='bx bx-user-circle'></i>
                                    </div>
                                    <div class="menu-title">Residents</div>
                                </a>
                            </router-link>

                            <router-link
                                v-show="barangayStatus && isKapitan"
                                v-permit:access="'app-establishments'"
                                tag="li"
                                to="/establishments">
                                <a>
                                    <div class="parent-icon"><i class='bx bx-store-alt'></i>
                                    </div>
                                    <div class="menu-title">Establishments</div>
                                </a>
                            </router-link>

                            <router-link
                                v-show="barangayStatus && isKapitan"
                                v-permit:access="'app-buildings'"
                                tag="li"
                                to="/buildings">
                                <a>
                                    <div class="parent-icon"><i class='bx bx-buildings'></i>
                                    </div>
                                    <div class="menu-title">Lot/Buildings</div>
                                </a>
                            </router-link>

                             <router-link
                                v-show="barangayStatus && isKapitan"
                                v-permit:access="'app-documents'"
                                tag="li"
                                :to="`/documents`">
                                <a>
                                    <div class="parent-icon"><i class='bx bx-file'></i>
                                    </div>
                                    <div class="menu-title">
                                        Documents
                                    </div>
                                </a>
                            </router-link>

                            <li class="menu-label"
                                v-show="barangayStatus && isKapitan">
                                JUDICIAL
                            </li>

                            <router-link
                                v-show="barangayStatus && isKapitan"
                                v-permit:access="'app-cases'"
                                tag="li"
                                :to="`/cases`">
                                <a>
                                    <div class="parent-icon"><i class='bx bx-folder'></i>
                                    </div>
                                    <div class="menu-title">
                                        Case Records
                                    </div>
                                </a>
                            </router-link>

                            <router-link
                                v-show="barangayStatus && isKapitan"
                                v-permit:access="'app-blotters'"
                                tag="li"
                                :to="`/blotters`">
                                <a>
                                    <div class="parent-icon"><i class='bx bx-folder'></i>
                                    </div>
                                    <div class="menu-title">
                                        Blotter Records
                                    </div>
                                </a>
                            </router-link>

                            <!-- <router-link
                                tag="li"
                                v-show="barangayStatus && isKapitan"
                                :to="`/vawcs?range[caseFiled]=${dateRange}`">
                                <a>
                                    <div class="parent-icon"><i class='bx bx-folder'></i>
                                    </div>
                                    <div class="menu-title">
                                        VAWC Records
                                    </div>
                                </a>
                            </router-link> -->

                            <li class="menu-label"
                                v-if="!isLoading('user') && isBarangay">
                                BARANGAY
                            </li>

                            <router-link
                                v-if="!isLoading('user') && isBarangay"
                                v-show="barangayStatus"
                                tag="li"
                                to="/barangay/dashboard">
                                <a>
                                    <div class="parent-icon"><i class='bx bx-bar-chart-square'></i>
                                    </div>
                                    <div class="menu-title">Dashboard</div>
                                </a>
                            </router-link>

                            <router-link
                                v-if="!isLoading('user') && isBarangay"
                                tag="li"
                                to="/barangay/billings"
                                v-permit:access="'my-barangay-billings'">
                                <a>
                                    <div class="parent-icon"><i class='bx bx-layer'></i>
                                    </div>
                                    <div class="menu-title">Billings</div>
                                </a>
                            </router-link>

                            <router-link
                                v-if="!isLoading('user') && isBarangay"
                                v-show="barangayStatus"
                                v-permit:access="'my-barangay-sms'"
                                tag="li"
                                to="/barangay/sms-transactions">
                                <a>
                                    <div class="parent-icon"><i class='bx bx-message-detail'></i>
                                    </div>
                                    <div class="menu-title">SMS Transactions</div>
                                </a>
                            </router-link>

                            <router-link
                                v-if="!isLoading('user') && isBarangay"
                                v-show="barangayStatus"
                                v-permit:access="'my-barangay-accounts'"
                                tag="li"
                                to="/barangay/accounts">
                                <a>
                                    <div class="parent-icon"><i class='bx bx-user'></i>
                                    </div>
                                    <div class="menu-title">User Accounts</div>
                                </a>
                            </router-link>

                            <li v-if="!isLoading('user') && isBarangay"
                                v-show="barangayStatus"
                                v-permit:access="[
                                    'my-barangay-officials',
                                    'my-barangay-puroks',
                                    'my-barangay-streets',
                                    'my-barangay-business-types',
                                    'my-barangay-document-templates',
                                    'my-barangay-id-templates',
                                    'my-barangay-case-setting',
                                ]"
                                :class="{ 'mm-active': settingsDropdown }">
                                <a class="has-arrow ap-point" @click="toggleDropdown('settings')">
                                    <div class="parent-icon"><i class='bx bx-cog'></i>
                                    </div>
                                    <div class="menu-title">
                                        Settings
                                    </div>
                                </a>
                                <ul v-if="!isLoading('user') && isBarangay"
                                    :class="settingsClass">
                                    <router-link
                                        v-permit:access="'my-barangay-officials'"
                                        tag="li"
                                        to="/barangay/officials">
                                        <a>
                                            <i class='bx bx-right-arrow-alt'></i> Officials
                                        </a>
                                    </router-link>

                                    <router-link
                                        v-show="isKapitan"
                                        v-permit:access="'my-barangay-case-members'"
                                        tag="li"
                                        to="/barangay/case-members">
                                        <a>
                                            <i class='bx bx-right-arrow-alt'></i> Case Members
                                        </a>
                                    </router-link>

                                    <router-link
                                        v-show="isKapitan"
                                        v-permit:access="'my-barangay-case-officers'"
                                        tag="li"
                                        to="/barangay/case-officers">
                                        <a>
                                            <i class='bx bx-right-arrow-alt'></i> Case Officers
                                        </a>
                                    </router-link>

                                    <router-link
                                        v-permit:access="'my-barangay-puroks'"
                                        tag="li"
                                        to="/barangay/puroks">
                                        <a>
                                            <i class='bx bx-right-arrow-alt'></i> Puroks/Sitios
                                        </a>
                                    </router-link>

                                    <router-link
                                        v-permit:access="'my-barangay-streets'"
                                        tag="li"
                                        to="/barangay/streets">
                                        <a>
                                            <i class='bx bx-right-arrow-alt'></i> Streets
                                        </a>
                                    </router-link>

                                    <router-link
                                        v-show="isKapitan"
                                        v-permit:access="'my-barangay-business-types'"
                                        tag="li"
                                        to="/barangay/business-types">
                                        <a>
                                            <i class='bx bx-right-arrow-alt'></i> Business Types
                                        </a>
                                    </router-link>

                                    <router-link
                                        v-show="isKapitan"
                                        v-permit:access="'my-barangay-document-templates'"
                                        tag="li"
                                        to="/barangay/templates">
                                        <a>
                                            <i class='bx bx-right-arrow-alt'></i> Document Templates
                                        </a>
                                    </router-link>

                                    <router-link
                                        v-show="isKapitan"
                                        tag="li"
                                        to="/barangay/id-templates">
                                        <a>
                                            <i class='bx bx-right-arrow-alt'></i> ID Templates
                                        </a>
                                    </router-link>

                                    <router-link
                                        v-show="isKapitan"
                                        v-permit:access="'my-barangay-case-templates'"
                                        tag="li"
                                        to="/barangay/case-templates">
                                        <a>
                                            <i class='bx bx-right-arrow-alt'></i> Case Templates
                                        </a>
                                    </router-link>

                                    <router-link
                                        v-show="isKapitan"
                                        v-permit:access="'my-barangay-case-setting'"
                                        tag="li"
                                        to="/barangay/case-setting">
                                        <a>
                                            <i class='bx bx-right-arrow-alt'></i> Case Setting
                                        </a>
                                    </router-link>
                                </ul>
                            </li>

                            <li class="menu-label"
                                v-if="!isLoading('user') && isAdmin">
                                ADMINISTRATION
                            </li>

                            <router-link
                                v-if="!isLoading('user') && isAdmin"
                                tag="li"
                                to="/administration/dashboard">
                                <a>
                                    <div class="parent-icon"><i class='bx bx-bar-chart-square'></i>
                                    </div>
                                    <div class="menu-title">Dashboard</div>
                                </a>
                            </router-link>

                            <router-link
                                v-if="!isLoading('user') && isAdmin"
                                tag="li"
                                to="/administration/barangays">
                                <a>
                                    <div class="parent-icon"><i class='bx bx-data'></i>
                                    </div>
                                    <div class="menu-title">Barangays</div>
                                </a>
                            </router-link>

                            <router-link
                                v-if="!isLoading('user') && isAdmin"
                                tag="li"
                                to="/administration/invoices">
                                <a>
                                    <div class="parent-icon"><i class='bx bx-layer'></i>
                                    </div>
                                    <div class="menu-title">Billings</div>
                                </a>
                            </router-link>

                            <router-link
                                v-if="!isLoading('user') && isAdmin"
                                tag="li"
                                to="/administration/sms-transactions">
                                <a>
                                    <div class="parent-icon"><i class='bx bx-message-detail'></i>
                                    </div>
                                    <div class="menu-title">SMS Transactions</div>
                                </a>
                            </router-link>

                            <router-link
                                v-if="!isLoading('user') && isAdmin"
                                tag="li"
                                to="/administration/accounts">
                                <a>
                                    <div class="parent-icon"><i class='bx bx-user'></i>
                                    </div>
                                    <div class="menu-title">User Accounts</div>
                                </a>
                            </router-link>

                             <li v-if="!isLoading('user') && isAdmin"
                                :class="{ 'mm-active': adminSettingsDropdown }">
                                <a class="has-arrow ap-point" @click="toggleDropdown('adminSettings')">
                                    <div class="parent-icon"><i class='bx bx-cog'></i>
                                    </div>
                                    <div class="menu-title">
                                        Templates
                                    </div>
                                </a>
                                <ul v-if="!isLoading('user') && isAdmin"
                                    :class="adminSettingsClass">

                                    <router-link
                                        tag="li"
                                        to="/administration/templates">
                                        <a>
                                            <div class="parent-icon"><i class='bx bx-file'></i>
                                            </div>
                                            <div class="menu-title">Barangay Document Templates</div>
                                        </a>
                                    </router-link>

                                    <router-link
                                        tag="li"
                                        to="/administration/case-templates">
                                        <a>
                                            <div class="parent-icon"><i class='bx bx-file'></i>
                                            </div>
                                            <div class="menu-title">Barangay Case Templates</div>
                                        </a>
                                    </router-link>

                                    <router-link
                                        tag="li"
                                        to="/administration/id-templates">
                                        <a>
                                            <div class="parent-icon"><i class='bx bx-id-card'></i>
                                            </div>
                                            <div class="menu-title">ID Templates</div>
                                        </a>
                                    </router-link>

                                    <router-link
                                        tag="li"
                                        to="/administration/document-types">
                                        <a>
                                            <div class="parent-icon"><i class='bx bx-file'></i>
                                            </div>
                                            <div class="menu-title">Document Templates</div>
                                        </a>
                                    </router-link>

                                    <router-link
                                        tag="li"
                                        to="/administration/case-types">
                                        <a>
                                            <div class="parent-icon"><i class='bx bx-file'></i>
                                            </div>
                                            <div class="menu-title">Case Templates</div>
                                        </a>
                                    </router-link>
                                </ul>
                             </li>
                            
                        </ul>
                        <!--end navigation-->
                    </div>
                </div>
            </div>
        </div>

    </div>
</template>

<script>
import { mapActions, mapGetters } from 'vuex';

import { Dater } from '@/utils';

export default
{
    data()
    {
        return {
            settingsDropdown: false,
            settingsClass: 'mm-collapse',

            adminSettingsDropdown: false,
            adminSettingsClass: 'mm-collapse'
        };
    },

    computed:
    {
        ...mapGetters({
            sidebar: 'layout/sidebar',
            accessUser: 'auth/accessUser',
            isLoading: 'auth/isLoading',
        }),

        isAdmin()
        {
            return this.accessUser.account_type.id == 1;
        },

        isBarangay()
        {
            return this.accessUser.account_type.id == 2;
        },

        barangayLogo()
        {
            return this.accessUser.barangay_profile.barangay_logo;
        },

        barangayName()
        {
            return this.accessUser.barangay_profile.barangay.name;
        },

        barangayStatus()
        {
            if (this.isBarangay)
                return this.accessUser.barangay_profile.status;
            
            return true;
        },

        dateRange()
        {
            return `${Dater.rawToday()},${Dater.rawToday()}`;
        },

        monthRange()
        {
            let date = Dater.firstAndLastDateOfMonth();

            return `${date.firstDate},${date.lastDate}`;
        },

        isKapitan()
        {
            if (this.isAdmin) return true;

            return process.env.APP_DOMAIN_REGISTRATION == 1;
        },
    },

    methods:
    {
        ...mapActions({
            setSidebar: 'layout/setSidebar',
        }),

        hover(bool)
        {
            this.setSidebar({
                name: 'hovered',
                bool: bool
            });
        },

        toggle()
        {
            this.setSidebar({
                name: 'toggled',
                bool: !this.sidebar('toggled')
            });
        },

        toggleDropdown(name)
        {
            this[`${name}Class`] = 'mm-collapsing';
            
            let dropdown = this[`${name}Dropdown`];

            this[`${name}Dropdown`] = !dropdown;

            setTimeout(() => {
                if(this[`${name}Dropdown`])
                {
                    this[`${name}Class`] = 'mm-collapse mm-show';
                }
                else
                {
                    this[`${name}Class`] = 'mm-collapse';
                }
            }, 50);
            
        },
    },
};
</script>
