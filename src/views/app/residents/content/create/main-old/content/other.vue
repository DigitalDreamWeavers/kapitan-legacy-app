<template>
    <div class="ap-margin-medium-top">
        <p class="ap-text-bold ap-text-primary">
            OTHER INFORMATION <span class="ap-text-italic">(Optional)</span>
        </p>

        <hr>

        <ap-input
            type="text"
            :readonly="isLoading('store')"
            :label="'Precinct No. (COMELEC)'"
            :placeholder="'ex. 000 0000 0000 0000'"
            v-model="form.precinct_no"
            :error="hasError('precinct_no') ? errors.precinct_no[0] : ''"/>

        <ap-grid :gutter="'small'">
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <ap-input
                    type="text"
                    :readonly="isLoading('store')"
                    :label="'Citizenship'"
                    :placeholder="'ex. FILIPINO'"
                    v-model="form.citizenship"
                    :error="hasError('citizenship') ? errors.citizenship[0] : ''"/>
            </div>
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <ap-input
                    list="religion"
                    type="text"
                    :readonly="isLoading('store')"
                    :label="'Religion'"
                    :placeholder="'ex. ROMAN CATHOLIC'"
                    v-model="form.religion"
                    :error="hasError('religion') ? errors.religion[0] : ''"/>
                <datalist id="religion">
                    <option value="ROMAN CATHOLIC" />
                    <option value="BORN AGAIN CHRISTIAN" />
                    <option value="BAPTIST" />
                    <option value="SEVENTH-DAY ADVENTIST" />
                    <option value="IGLESIA NI CRISTO" />
                    <option value="JEHOVAS WITNESS" />
                    <option value="UNITED CHURCH OF CHRIST" />
                    <option value="PROTESTANT" />
                    <option value="ISLAM" />
                    <option value="HINDUISM" />
                    <option value="BUDDHISM" />
                </datalist>
            </div>
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <ap-input
                    list="blood_type"
                    type="text"
                    :readonly="isLoading('store')"
                    :label="'Blood Type'"
                    :placeholder="'ex. O+'"
                    v-model="form.blood_type"
                    :error="hasError('blood_type') ? errors.blood_type[0] : ''"/>
                <datalist id="blood_type">
                    <option value="A+" />
                    <option value="A-" />
                    <option value="B+" />
                    <option value="AB+" />
                    <option value="AB-" />
                    <option value="O+" />
                    <option value="O-" />
                </datalist>
            </div>
        </ap-grid>

        <div class="ap-margin-top">
            <label class="ap-text-bold ap-form-label"
                :class="{ 'ap-text-danger': hasError('health_history')}">
                Health History
            </label>

            <textarea
                cols="30"
                rows="3"
                class="ap-textarea ap-textarea-message"
                placeholder="type any health history here . . ."
                v-model="form.health_history">
            </textarea>

            <small class="ap-text-bold ap-text-danger"
                v-if="hasError('health_history')">
                <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                {{errors.health_history[0]}}
            </small>
        </div>

        <div class="ap-margin-top">
            
            <label class="ap-text-bold ap-form-label"
                :class="{ 'ap-text-danger': hasError('skills')}">
                Skills
            </label>

            <textarea
                cols="30"
                rows="3"
                class="ap-textarea ap-textarea-message"
                placeholder="type any skills here . . ."
                v-model="form.skills">
            </textarea>

            <small class="ap-text-bold ap-text-danger"
                v-if="hasError('skills')">
                <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                {{errors.skills[0]}}
            </small>
        </div>

        <div class="ap-margin-top">
            <label class="ap-text-bold ap-form-label"
                :class="{ 'ap-text-danger': hasError('pending')}">
                Other Remarks
            </label>

            <textarea
                cols="30"
                rows="3"
                class="ap-textarea ap-textarea-message"
                placeholder="type any remarks here . . ."
                v-model="form.pending">
            </textarea>

            <small class="ap-text-bold ap-text-danger"
                v-if="hasError('pending')">
                <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                {{errors.pending[0]}}
            </small>
        </div>

    </div>
</template>

<script>
import { mapGetters } from 'vuex';

export default
{
    computed:
    {
        ...mapGetters({
            isLoading: 'appResident/isLoading',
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

        form()
        {
            return this.$parent.$data.form;
        },
    },

    methods:
    {
        hasError(name = null)
        {
            return this.$parent.hasError(name);
        },
    },
};
</script>
