<template>
    <div class="ap-animate ap-animate-fade-in">

        <div class="ap-margin-top">
            <form class="ap-form-stacked"
                @submit.prevent="add()">
                <fieldset>
                    <ap-input
                        class="ap-margin-remove-bottom"
                        type="text"
                        :readonly="submitLoading"
                        :label="'ADDITIONAL INPUT'"
                        :placeholder="'ex. PURPOSE'"
                        v-model="keyword" />
                    <small class="ap-text-italic">
                        Note: Press ENTER to save
                    </small>
                </fieldset>
            </form>

            <div class="ap-margin-small-top"
                v-if="form.inputs.length">

                <p class="ap-text-italic ap-text-bold">
                    SAVED INPUTS:
                </p>

                <div class="ap-card ap-card-body ap-card-small ap-card-default ap-padding-small ap-margin-xsmall-top"
                    v-for="(item, index) in form.inputs"
                    :key="index">

                    <ap-grid :gutter="'small'"
                        class="ap-flex-middle ap-margin-remove-bottom">
                        <div class="ap-width-expand">
                            <div v-if="item.key.includes('date')">
                                <ap-input
                                    type="date"
                                    :label="item.label"
                                    :placeholder="'enter default value here'"
                                    v-model="item.value" />
                            </div>
                            <div v-else-if="item.key.includes('time')">
                                <ap-input
                                    type="time"
                                    :label="item.label"
                                    :placeholder="'enter default value here'"
                                    v-model="item.value" />
                            </div>
                            <div v-else-if="item.key.includes('statement')">
                                <label class="ap-form-label ap-text-bold">
                                    {{item.label}}
                                </label>
                                <textarea
                                    class="ap-textarea ap-textarea-message"
                                    cols="30"
                                    rows="20"
                                    required="true"
                                    placeholder="enter statement here..."
                                    v-model="item.value">
                                </textarea>
                            </div>
                            <div v-else>
                                <ap-input
                                    type="text"
                                    :label="item.label"
                                    :placeholder="'enter default value here'"
                                    v-model="item.value" />
                            </div>
                        </div>
                        <div class="ap-text-right">
                            <ap-button
                                type="button"
                                :size="'small'"
                                :color="'danger'"
                                :outline="true"
                                @click="remove(index)">
                                <i class="lni lni-close"></i>
                            </ap-button>
                        </div>
                    </ap-grid>
                </div>
            </div>
            <div class="ap-card ap-card-body ap-card-small ap-card-default ap-padding-small ap-margin-top"
                v-else>
                <p class="ap-text-italic">No input yet</p>
            </div>

        </div>
        
    </div>
</template>

<script>
import { Text, Toast } from '@/utils';

export default
{
    data()
    {
        return {
            keyword: ''
        }
    },

    computed:
    {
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

        
        brgyCase()
        {
            return this.$parent.$data.brgyCase;
        },

        brgyCaseLoading()
        {
            return this.$parent.$data.brgyCaseLoading;
        },

        template()
        {
            return this.$parent.$data.template;
        },

        templateLoading()
        {
            return this.$parent.$data.templateLoading;
        },

        submitLoading()
        {
            return this.$parent.$data.submitLoading;
        },

        form()
        {
            return this.$parent.$data.form;
        }
    },

    methods:
    {
        add()
        {
            let checking = this.form.inputs.find(row => row.key == Text.wordToValidKey(this.keyword));

            if (checking) return Toast.error({
                message: 'Word input already exists.'
            });

            let input = {
                type: 'word',
                label: this.keyword.toUpperCase(),
                key: Text.wordToValidKey(this.keyword),
                value: ''
            };
            
            this.form.inputs.push(input);

            this.keyword = '';
        },

        remove(index)
        {
            this.form.inputs.splice(index, 1);
        },

        hasError(name = null)
        {
            return this.$parent.hasError(name);
        },
    },
};
</script>
