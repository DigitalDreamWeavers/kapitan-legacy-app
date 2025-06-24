<template>
    <div class="ap-padding-small">
        
        <div v-if="!isLoading('show')">
            <header-component />

            <ap-grid :gutter="'small'">

                <div class="ap-width-1-1@s ap-width-1-4@m ap-width-1-4@l">
                    
                    <sidebar-component />

                </div>

                <div class="ap-width-1-1@s ap-width-3-4@m ap-width-3-4@l">
                    
                    <free-content-component
                        v-if="document.constituent_type.id == 1" />

                    <resident-content-component
                        v-else-if="document.constituent_type.id == 2" />

                    <establishment-content-component
                        v-else-if="document.constituent_type.id == 3" />

                    <building-content-component
                        v-else-if="document.constituent_type.id == 4" />

                </div>

            </ap-grid>

            <footer-component />
        </div>

        <div class="ap-text-center ap-margin-medium-top"
            v-else>

            <ap-loader
                :size="'large'" />

            <p class="ap-text-italic ap-margin-top">
                LOADING DOCUMENT...
            </p>
        </div>

    </div>
</template>

<script>
import { mapGetters } from 'vuex';

import HeaderComponent from './content/header';
import SidebarComponent from './content/sidebar';
import FooterComponent from './content/footer';

import FreeContentComponent from './content/constituent/free';
import ResidentContentComponent from './content/constituent/resident';
import EstablishmentContentComponent from './content/constituent/establishment';
import BuildingContentComponent from './content/constituent/building';

export default
{
    components:
    {
        HeaderComponent,
        SidebarComponent,
        FreeContentComponent,
        ResidentContentComponent,
        EstablishmentContentComponent,
        BuildingContentComponent,
        FooterComponent,
    },

    computed:
    {
        ...mapGetters({
            document: 'appDocument/selected',
            isLoading: 'appDocument/isLoading',
        }),
    },
};
</script>
