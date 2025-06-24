<template>
    <li>
        <div class="ap-card ap-card-body ap-card-default ap-padding-small">
            <ap-grid>
                <div class="ap-width-expand">
                    <p class="ap-text-bold ap-margin-small">
                        INCLUSION {{$vnode.key + 1}}
                    </p>
                </div>
                <div class="ap-text-right">
                    <ap-button
                        v-if="inclusions.length > 1"
                        type="button"
                        :color="'danger'"
                        :size="'small'"
                        :outline="true"
                        :rounded="true"
                        @click="$parent.$parent.removeInclusion($vnode.key)">
                        REMOVE
                    </ap-button>
                </div>
            </ap-grid>

            <ap-grid :gutter="'small'">
                <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                    <ap-input
                        type="date"
                        required="true"
                        :readonly="isLoading('store')"
                        :label="'* Start Date'"
                        v-model="form.start_date"
                        :error="hasError(`inclusions.${$vnode.key}.start_date`) ? errors[`inclusions.${$vnode.key}.start_date`][0] : ''"/>
                </div>
                <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                    <ap-input
                        type="date"
                        required="true"
                        :readonly="isLoading('store')"
                        :label="'* End Date'"
                        v-model="form.end_date"
                        :error="hasError(`inclusions.${$vnode.key}.end_date`) ? errors[`inclusions.${$vnode.key}.end_date`][0] : ''"/>
                </div>
            </ap-grid>

            <ap-grid :gutter="'small'">
                <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                    <div class="ap-margin">
                        <label class="ap-form-label ap-text-bold"
                            :class="{ 'ap-text-danger': hasError(`inclusions.${$vnode.key}.inclusion_type`)}">
                            * Type of Inclusion
                        </label>
                        <select class="ap-select"
                            v-model="form.inclusion_type"
                            required="true"
                            @change="onChangeInclusionType">
                            <option :value="''" disabled>-- select type --</option>
                            <option :value="1">OTHER CHARGES</option>
                            <option :value="2">DOMAIN & HOSTING</option>
                            <option :value="3">VIRTUAL STORAGE</option>
                            <option :value="4">BRANDING SMS</option>
                            <option :value="5">REGULAR SMS</option>
                        </select>

                        <small class="ap-text-bold vh-text-danger"
                            v-if="hasError(`inclusions.${$vnode.key}.inclusion_type`)">
                            {{errors[`inclusions.${$vnode.key}.inclusion_type`][0]}}
                        </small>
                    </div>
                </div>
                <div class="ap-width-1-1@s ap-width-2-3@m ap-width-2-3@l">
                    <ap-input
                        list="nameOfServices"
                        type="text"
                        :readonly="isLoading('store')"
                        :label="'* Name of Service'"
                        :placeholder="'ex. DOMAIN & HOSTING'"
                        v-model="form.name"
                        :error="hasError(`inclusions.${$vnode.key}.name`) ? errors[`inclusions.${$vnode.key}.name`][0] : ''"/>

                    <datalist id="nameOfServices">
                        <option value="DOMAIN & HOSTING" />
                        <option value="VIRTUAL STORAGE (GB)" />
                        <option value="BRANDING SMS" />
                        <option value="REGULAR SMS" />
                    </datalist>
                </div>
            </ap-grid>

            <ap-grid :gutter="'small'">
                <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                    <ap-input
                        type="number"
                        required="true"
                        :readonly="isLoading('store')"
                        :label="'* Qty'"
                        v-model="form.quantity"
                        :error="hasError(`inclusions.${$vnode.key}.quantity`) ? errors[`inclusions.${$vnode.key}.quantity`][0] : ''"/>
                </div>
                <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                    <ap-input
                        type="number"
                        step=".01"
                        required="true"
                        :readonly="isLoading('store')"
                        :label="'* Unit Price'"
                        v-model="form.unit_price"
                        :error="hasError(`inclusions.${$vnode.key}.unit_price`) ? errors[`inclusions.${$vnode.key}.unit_price`][0] : ''"/>
                </div>
                <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                    <ap-input
                        type="number"
                        step=".01"
                        required="true"
                        :readonly="isLoading('store')"
                        :label="'Discount'"
                        v-model="form.discount"
                        :error="hasError(`inclusions.${$vnode.key}.discount`) ? errors[`inclusions.${$vnode.key}.discount`][0] : ''"/>
                </div>
            </ap-grid>

            <div class="ap-margin-small-top">
                <label class="ap-form-label ap-text-bold"
                    :class="{ 'ap-text-danger': hasError(`inclusions.${$vnode.key}.remarks`) }">
                    Other remarks
                </label>

                <textarea
                    class="ap-textarea ap-textarea-message"
                    placeholder="any remarks here"
                    cols="30"
                    rows="5">
                </textarea>

                <small class="ap-text-bold ap-text-danger"
                    v-if="hasError(`inclusions.${$vnode.key}.remarks`)">
                    {{errors[`inclusions.${$vnode.key}.remarks`][0]}}
                </small>
            </div>
        </div>
    </li>
</template>

<script>
import { mapGetters } from 'vuex';

export default
{
    props:
    {
        form: Object,
    },

    computed:
    {
        ...mapGetters({
            isLoading: 'adminInvoice/isLoading',
        }),

        errors:
        {
            get()
            {
                return this.$parent.$parent.$data.errors;
            },

            set(value)
            {
                this.$parent.$parent.$data.errors = value;
            },
        },

        inclusions()
        {
            return this.$parent.$parent.$data.form.inclusions;
        },

        barangay()
        {
            return this.$parent.$parent.$data.barangay;
        },
    },

    methods:
    {
        onChangeInclusionType(event)
        {
            let value = event.target.value;

            if (value == 2)
            {
                this.form.name = 'DOMAIN & HOSTING';
                this.form.unit_price = this.barangay.domain_hosting;
            }
            else if (value == 3){
                this.form.name = 'VIRTUAL STORAGE';
                this.form.unit_price = this.barangay.virtual_storage;
            }
            else if (value == 4)
            {
                this.form.name = 'BRANDING SMS';
                this.form.unit_price = this.barangay.branding_sms;
            }
            else if (value == 5)
            {
                this.form.name = 'REGULAR SMS';
                this.form.unit_price = this.barangay.regular_sms;
            }
            else
            {
                this.form.name = 'OTHER CHARGES: ';
                this.form.unit_price = 0;
            }
        },

        hasError(name = null)
        {
            return this.$parent.$parent.hasError(name);
        },
    },
};
</script>