<template>
    <div>

        <main-component v-if="$route.meta.subPage === 'main'"  />

        <proceedings-component v-else-if="$route.meta.subPage === 'proceedings'"  />

        <settlements-component v-else-if="$route.meta.subPage === 'settlements'"  />

        <documents-component v-else-if="$route.meta.subPage === 'documents'"  />

    </div>
</template>

<script>

import MainComponent from './content/main';
import ProceedingsComponent from './content/proceedings';
import SettlementsComponent from './content/settlements';
import DocumentsComponent from './content/documents';

export default
{
    name: 'CreateLuponCases',

    components:
    {
        MainComponent,
        ProceedingsComponent,
        SettlementsComponent,
        DocumentsComponent,
    },
};
</script>
