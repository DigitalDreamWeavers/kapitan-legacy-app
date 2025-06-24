<template>
    <div class="ap-margin-auto ap-width-xxlarge ap-margin-top">

        <div class="card card-body ap-padding border-top border-warning border-0 border-4">
            <div>
                <label>Fill-out the form appropriately.</label>
            </div>

            <div>
                <small class="ap-text-italic">
                    <span class="ap-text-bold">Note:</span> Asterisk (*) inputs are needed to be filled-out.
                </small>
            </div>

            <form class="ap-form-stacked ap-margin-top"
                @submit.prevent="submit()">

                <fieldset class="ap-fieldset">

                    <building-component />

                    <owner-component />

                </fieldset>

                
                <div class="ap-margin ap-text-right"
                    v-if="!isLoading('edit')">
                    <router-link
                        v-if="!isLoading('update')"
                        class="ap-button ap-button-default ap-button-full-rounded ap-margin-small-right"
                        :to="`/buildings/${$route.params.code}`">
                        Cancel
                    </router-link>
                    <ap-button
                        type="submit"
                        :color="'primary'"
                        :rounded="true"
                        :loading="isLoading('update')">
                        Submit
                    </ap-button>
                </div>
            </form>
        </div>

    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import { Form, Toast } from '@/utils';

import BuildingComponent from './content/building';
import OwnerComponent from './content/owner';

export default
{
    name: 'Main',

    components:
    {
        BuildingComponent,
        OwnerComponent
    },

    data()
    {
        return {
            errors: {},

        };
    },

    created()
    {
        window.scrollTo(0,0);

        this.loadForm();
    },

    computed:
    {
        ...mapGetters({
            form: 'appBuilding/editForm',
            isLoading: 'appBuilding/isLoading',
        }),
    },

    methods:
    {
        ...mapActions({
            update: 'appBuilding/update',
            edit: 'appBuilding/edit',
        }),

        async submit()
        {
            this.errors = {};
            
            const response = await this.update({
                url: `/building/${this.$route.params.code}`,
                form: this.form,
            });

            if (response.status === 200)
            {
                Toast.success({
                    message: 'Lot/Building has been updated.'
                });

                this.$router.push(`/buildings/${response.data.slug.code}`);
            }
            else if (response.status === 422)
            {
                window.scrollTo(0,0);

                this.errors = response.data.errors;

                Toast.error({
                    message: 'Form Validation: Kindly double check your form.'
                });
            }
            else if (response.status === 403)
            {
                let message = 'Sorry, you cannot perform this action.';

                Toast.error({
                    message: response.data.error.description
                        ? response.data.error.description
                        : message,
                });
            }
            else if (response.status === 404)
            {
                let message = 'Data not found. Please try again.';

                Toast.error({
                    message: response.data.error.description
                        ? response.data.error.description
                        : message,
                });
            }
            else
            {
                let message = 'Something went wrong. Please try again.';

                Toast.error({
                    message: response.data.error.description
                        ? response.data.error.description
                        : message,
                });
            }
        },

        async loadForm()
        {
            await this.edit(`/building/${this.$route.params.code}/edit`);
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },
    },
}
</script>
