<template>
    <div class="ap-margin-top">
        
        <ap-grid :gutter="'small'">
            <div class="ap-width-1-1@s ap-width-1-5@m ap-width-1-5@l">
                <ap-input
                    v-if="!isLoading('edit')"
                    type="number"
                    :required="true"
                    :readonly="isLoading('store')"
                    :label="'* Order No.'"
                    v-model="form.order_no"
                    :error="hasError('order_no') ? errors['order_no'][0] : ''"/>
                <div v-else>
                    <label class="ap-form-label ap-text-bold">
                        * Order No.
                    </label>
                    <ap-placeholder
                        :size="'medium'" />
                </div>
            </div>
            <div class="ap-width-1-1@s ap-width-4-5@m ap-width-4-5@l">
                <div class="ap-margin">
                    <label class="ap-text-bold ap-form-label">
                        * Case Level
                    </label>
                    <select class="ap-select"
                        v-if="!isLoading('edit')"
                        v-model="form.case_level">
                        <option :value="''" disabled>-- select level --</option>
                        <option :value="'MEDIATION'">MEDIATION</option>
                        <option :value="'CONCILIATION'">CONCILIATION</option>
                        <option :value="'CFA'">CFA</option>
                    </select>
                    <ap-placeholder
                        v-else
                        :size="'medium'" />
                </div>
            </div>
        </ap-grid>

        <ap-input
            v-if="!isLoading('edit')"
            type="text"
            :required="true"
            :readonly="isLoading('store')"
            :label="'* Name of Template'"
            :placeholder="'ex. NOTICE OF HEARING'"
            v-model="form.name"
            :error="hasError('name') ? errors['name'][0] : ''"/>
        <div v-else>
            <label class="ap-form-label ap-text-bold">
                * Name of Template
            </label>
            <ap-placeholder
                :size="'medium'" />
        </div>

        <ap-input
            v-if="!isLoading('edit')"
            type="text"
            :readonly="isLoading('store')"
            :label="'Description'"
            :placeholder="'any description'"
            v-model="form.description"
            :error="hasError('description') ? errors['description'][0] : ''"/>
        <div v-else>
            <label class="ap-form-label ap-text-bold">
                Description
            </label>
            <ap-placeholder
                :size="'medium'" />
        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

export default 
{
    computed:
    {
        ...mapGetters({
            form: 'myBarangayCaseTemplate/editForm',
            isLoading: 'myBarangayCaseTemplate/isLoading',
        }),

        errors:
        {
            get()
            {
                return this.$parent.$data.errors;
            },

            set(value)
            {
                this.$parent.$data.errors = value;
            },
        },
    },

    methods:
    {
        hasError(name = null)
        {
            return this.$parent.hasError(name);
        },
    },
}
</script>