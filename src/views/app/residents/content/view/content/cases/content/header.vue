<template>
    <div class="ap-margin">
        <h4 class="ap-text-bold ap-text-primary">
            LUPON CASES
        </h4>
        <p class="ap-text-bold ap-text-italic">
            IMPORTANT NOTE:
        </p>
        <ul class="ap-list">
            <li>
                <p class="ap-text-italic ap-margin-remove">
                    Data showing below matches the inputs in Lupon Cases either COMPLAINANT or RESPONDENT and are still subject to verification.
                </p>
            </li>
            <li>
                <p class="ap-text-italic ap-margin-remove">
                    Once verified, click the CONFIRM button to state verification. Otherwise, click MISSMATCH button to clear case association.
                </p>
            </li>
        </ul>
    </div>
</template>

<script>
import { mapGetters } from 'vuex';

export default
{
    name: 'Header',

    computed:
    {
        ...mapGetters({
            items: 'appResidentCase/items',
            isLoading: 'appResidentCase/isLoading',
            page: 'appResidentCase/page',
        }),
    },

    methods:
    {
        openModal(name)
        {
            this.$parent.toggleModal(name, true);
        },
    },
};
</script>
