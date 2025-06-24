<template>
    <div class="card card-body">
        
        <ap-grid :gutter="'small'">

            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                
                <list-component />

            </div>

            <div class="ap-width-1-1@s ap-width-2-3@m ap-width-2-3@l">

                <view-component />

            </div>
        </ap-grid>
    </div>
</template>

<script>
import ListComponent from './content/list';
import ViewComponent from './content/view';

export default
{
    name: 'Chats',

    components:
    {
        ListComponent,
        ViewComponent,
    },
};
</script>
