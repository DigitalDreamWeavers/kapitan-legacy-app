<template>
    <div class="card card-body border-top border-primary border-0 border-4">
        
        <header-component />

        <ap-grid :gutter="'small'">

            <div class="ap-width-1-1@s ap-width-1-4@m ap-width-1-4@l"
                v-if="!isSantaRita">
                
                <sidebar-component />

            </div>

            <div :class="isSantaRita ? 'ap-width-1-1' : 'ap-width-1-1@s ap-width-3-4@m ap-width-3-4@l'">
                
                <free-content-component
                    v-if="form.constituent_type_id == 1" />

                <resident-content-component
                    v-else-if="form.constituent_type_id == 2" />

                <establishment-content-component
                    v-else-if="form.constituent_type_id == 3" />

                <building-content-component
                    v-else-if="form.constituent_type_id == 4" />

            </div>

        </ap-grid>

        <footer-component />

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
            form: 'appDocument/editForm',
            isLoading: 'appDocument/isLoading',
        }),

        isSantaRita()
        {
            return this.form.barangay.barangay_name == 'SANTA RITA' || this.form.barangay.id == 8404;
        },
    },
};
</script>
