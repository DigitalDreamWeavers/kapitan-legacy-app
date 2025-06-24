<template>
    <li class="ap-animate ap-animate-fade-in">
        
        <div v-show="selectedIndex == $vnode.key">

            <ap-grid
                :gutter="'small'">
                <div class="ap-width-expand@m">
                    <small class="ap-text-bold ap-margin-remove">
                        OFFICIAL {{$vnode.key + 1}}
                    </small>
                </div>
                <div class="ap-text-right@m">
                    <ap-button
                        v-if="$parent.$parent.$data.form.officials.length > 1"
                        type="button"
                        :color="'danger'"
                        :size="'small'"
                        :outline="true"
                        :rounded="true"
                        @click="$parent.removeIndex($vnode.key)">
                        <i class="lni lni-trash"></i>
                    </ap-button>
                </div>
            </ap-grid>

            <div class="ap-margin">
                    <label class="ap-form-label ap-text-bold"
                        :class="{ 'ap-text-danger': hasError(`officials.${$vnode.key}.position_id`)}">
                        * Position
                    </label>
                    <select class="ap-select"
                        :readonly="isLoading('store')"
                        v-model="form.position_id"
                        :required="true">
                        <option :value="''" disabled>-- select position --</option>
                        <option :value="1">PUNONG BARANGAY</option>
                        <option :value="2">KAGAWAD</option>
                        <option :value="3">SK CHAIRMAN</option>
                        <option :value="4">SK KAGAWAD</option>
                        <option :value="5">BARANGAY SECRETARY</option>
                        <option :value="6">BARANGAY TREASURER</option>
                        <option :value="7">BARANGAY ADMINISTRATOR</option>
                        <option :value="8">BARANGAY EXECUTIVE ASSISTANT</option>
                        <option :value="9">BARANGAY CLERK</option>
                    </select>

                    <small class="ap-text-bold ap-text-danger"
                        v-if="hasError(`officials.${$vnode.key}.position_id`)">
                        <i class="bx bx-info-circle"></i> {{errors[`officials.${$vnode.key}.position_id`][0]}}
                    </small>
                </div>

            <ap-grid
                :gutter="'small'">
                <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                    <ap-input
                        type="text"
                        :required="true"
                        :readonly="isLoading('store')"
                        :label="'* Prefix'"
                        :placeholder="'ex. HON.'"
                        v-model="form.prefix"
                        :error="hasError(`officials.${$vnode.key}.prefix`) ? errors[`officials.${$vnode.key}.prefix`][0] : ''"/>
                </div>
                <div class="ap-width-1-1@s ap-width-2-3@m ap-width-2-3@l">
                    <ap-input
                        type="text"
                        :required="true"
                        :readonly="isLoading('store')"
                        :label="'* Full Name'"
                        :placeholder="'ex. JUAN DELA CRUZ'"
                        v-model="form.name"
                        :error="hasError(`officials.${$vnode.key}.name`) ? errors[`officials.${$vnode.key}.name`][0] : ''"/>
                </div>
            </ap-grid>

            <div class="ap-margin-top">
                <form class="ap-form-stacked"
                @submit.prevent="add()">
                    <fieldset>
                        <ap-input
                            type="text"
                            :readonly="isLoading('store')"
                            :label="'* Committee'"
                            :placeholder="'ex. Committee on Education'"
                            v-model="keyword" />
                    </fieldset>
                </form>
                
                <div class="ap-margin-small-top"
                    v-if="form.committees.length">
                    <div class="ap-inline ap-margin-xsmall-right"
                        v-for="(item, index) in form.committees"
                        :key="index">
                        <div class="ap-chips">
                            <p class="ap-margin-remove ap-flex-middle">
                                <span>
                                    {{item}}
                                </span>
                                <a class="ap-link-reset ap-point ap-chips-close"
                                    @click="remove(index)">
                                    <i class="lni lni-times"></i>
                                </a>
                            </p>
                            
                        </div>
                    </div>
                </div>
                <div class="ap-margin-top" v-else>
                    <p class="ap-text-italic">No committee yet</p>
                </div>
            </div>

            <div class="ap-margin">
                <label class="ap-text-bold ap-form-label"
                    :class="{ 'ap-text-danger': hasError('registered_domain')}">
                    * Registered Domain
                </label>

                <select
                    class="ap-select"
                    :required="true"
                    v-model="form.registered_domain"
                    :readonly="isLoading('store')">
                    <option :value="''" disabled>-- select domain --</option>
                    <option :value="1">KAPITAN.PH</option>
                    <option :value="2">KABATAAN.PH</option>
                </select>

                <small class="ap-text-bold ap-text-danger"
                    v-if="hasError(`officials.${$vnode.key}.registered_domain`)">
                    <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                    {{errors[`officials.${$vnode.key}.registered_domain`][0]}}
                </small>
            </div>
        </div>

        <div v-show="selectedIndex != $vnode.key">

            <ap-grid :gutter="'small'">

                <div class="ap-width-expand@m">
                    <p class="ap-text-bold ap-margin-remove">
                        {{form.name}}
                    </p>
                    <small>
                        {{positionName}}
                    </small>
                    <div class="ap-margin-xsmall-top"
                        v-if="form.committees.length">
                        <div class="ap-inline ap-margin-xsmall-right"
                            v-for="(item, index) in form.committees"
                            :key="index">
                            <div class="ap-chips">
                                <p class="ap-margin-remove ap-flex-middle">
                                    <span>
                                        {{item}}
                                    </span>
                                </p>
                            </div>
                        </div>
                    </div>
                    <div class="ap-margin-top" v-else>
                        <p class="ap-text-italic">No committee yet</p>
                    </div>
                </div>

                <div class="ap-text-right@m">
                    <ap-button
                        class="ap-margin-xsmall-right"
                        type="button"
                        :color="'secondary'"
                        :size="'small'"
                        :outline="true"
                        :rounded="true"
                        @click="$parent.selectIndex($vnode.key)">
                        <i class="lni lni-pencil"></i>
                    </ap-button>
                    <ap-button
                        v-if="$parent.$parent.$data.form.officials.length > 1"
                        type="button"
                        :color="'danger'"
                        :size="'small'"
                        :outline="true"
                        :rounded="true"
                        @click="$parent.removeIndex($vnode.key)">
                        <i class="lni lni-trash"></i>
                    </ap-button>
                </div>
            </ap-grid>

            <div class="ap-margin-small-top"
                v-if="hasIndexError">
                <small class="ap-text-bold ap-text-danger">
                    <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                    official contains an error.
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

    data()
    {
        return {
            keyword: ''
        };
    },

    computed:
    {
        ...mapGetters({
            isLoading: 'adminBarangay/isLoading',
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

        selectedIndex()
        {
            return this.$parent.$data.selectedIndex;
        },

        hasIndexError()
        {
            return this.hasError(`officials.${this.$vnode.key}.position_id`) || this.hasError(`officials.${this.$vnode.key}.name`) || this.hasError(`officials.${this.$vnode.key}.committees`);
        },

        positionName()
        {
            if (this.form.position_id)
            {
                if (this.form.position_id == 1) return 'Punong Barangay';

                else if (this.form.position_id == 2) return 'Barangay Kagawad';

                else if (this.form.position_id == 3) return 'SK Chairman';

                else if (this.form.position_id == 4) return 'SK Kagawad';

                else if (this.form.position_id == 5) return 'Barangay Secretary';

                else if (this.form.position_id == 6) return 'Barangay Treasurer';

                else if (this.form.position_id == 7) return 'Barangay Administrator';

                else if (this.form.position_id == 8) return 'Barangay Executive Assistant';

                else if (this.form.position_id == 9) return 'Barangay Clerk';

                else if (this.form.position_id == 10) return 'SK Secretary';

                else if (this.form.position_id == 11) return 'SK Treasurer';

                else if (this.form.position_id == 11) return 'SK Clerk';
            }

            return 'N/A';
        }
    },

    methods:
    {
        add()
        {
            this.form.committees.unshift(this.keyword);

            this.keyword = '';
        },

        remove(index)
        {
            this.form.committees.splice(index, 1);
        },

        hasError(name = null)
        {
            return this.$parent.$parent.hasError(name);
        },
    },
};
</script>
