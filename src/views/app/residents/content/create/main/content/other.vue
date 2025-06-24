<template>
    <div class="ap-margin-small-top">

        <ap-grid :gutter="'small'">
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <ap-input
                    list="workStatus"
                    type="text"
                    :readonly="isLoading('store')"
                    :label="'Current Employment Status'"
                    :placeholder="'ex. EMPLOYED'"
                    v-model="form.work_status"
                    :error="hasError('work_status') ? errors.work_status[0] : ''"/>
                <datalist id="workStatus">
                    <option value="EMPLOYED" />
                    <option value="SELF-EMPLOYED" />
                    <option value="UNEMPLOYED" />
                    <option value="RESIGNED" />
                    <option value="FINISHED CONTRACT" />
                    <option value="TERMINATED/LAID OFF" />
                </datalist>
            </div>
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <label class="ap-text-bold ap-form-label"
                    :class="{ 'ap-text-danger': hasError('civil_status')}">
                    Civil Status
                </label>

                <select
                    class="ap-select"
                    v-model="form.civil_status"
                    :readonly="isLoading('store')">
                    <option :value="''" disabled>-- select status --</option>
                    <option :value="1">SINGLE</option>
                    <option :value="2">MARRIED</option>
                    <option :value="3">DIVORCED</option>
                    <option :value="4">SEPARATED</option>
                    <option :value="5">WIDOWED</option>
                    <option :value="6">OTHER</option>
                </select>

                <small class="ap-text-bold ap-text-danger"
                    v-if="hasError('civil_status')">
                    <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                    {{errors.civil_status[0]}}
                </small>
            </div>
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <label class="ap-form-label ap-text-bold">
                    Head of household?
                </label>

                <div class="ap-inline ap-margin-small-top">
                    <label for="is-household-yes">
                        <input class="ap-checkbox" id="is-household-yes" type="radio"
                            :value="1"
                            v-model="form.is_household">
                        <span class="ap-margin-small-left">
                            Yes
                        </span>
                    </label>
                </div>
                <div class="ap-inline ap-margin-small-top ap-margin-left">
                    <label for="is-household-no">
                        <input class="ap-checkbox" id="is-household-no" type="radio"
                            :value="0"
                            v-model="form.is_household">
                        <span class="ap-margin-small-left">
                            No
                        </span>
                    </label>
                </div>
            </div>
        </ap-grid>

        <ap-grid :gutter="'small'"
            class="ap-margin-medium-top">
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                <ap-input
                    type="text"
                    :readonly="isLoading('store')"
                    :label="'Place of Birth'"
                    :placeholder="'ex. OLONGAPO CITY'"
                    v-model="form.place_of_birth"
                    :error="hasError('place_of_birth') ? errors.place_of_birth[0] : ''"/>
                
            </div>
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                <ap-input
                    type="text"
                    :readonly="isLoading('store')"
                    :label="'E-mail'"
                    :placeholder="'ex. juan.delacruz@email.com'"
                    v-model="form.email"
                    :error="hasError('email') ? errors.email[0] : ''"/>
            </div>
        </ap-grid>

        <ap-grid
            :gutter="'small'">
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                <ap-input
                    type="text"
                    :readonly="isLoading('store')"
                    :label="'Precinct No. (COMELEC)'"
                    :placeholder="'ex. 000 0000 0000 0000'"
                    v-model="form.precinct_no"
                    :error="hasError('precinct_no') ? errors.precinct_no[0] : ''"/>
            </div>
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                <ap-input
                    type="text"
                    :readonly="isLoading('store')"
                    :label="'Citizenship'"
                    :placeholder="'ex. FILIPINO'"
                    v-model="form.citizenship"
                    :error="hasError('citizenship') ? errors.citizenship[0] : ''"/>
            </div>
        </ap-grid>

        <ap-grid :gutter="'small'">
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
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
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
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

        <div class="ap-margin-top ap-margin-bottom">
            <label class="ap-form-label ap-text-bold">
                Organ Donor?
            </label>

            <div class="ap-inline ap-margin-small-top">
                <label for="organ-donor-yes">
                    <input class="ap-checkbox" id="organ-donor-yes" type="radio"
                        :value="'YES'"
                        v-model="form.organ_donor">
                    <span class="ap-margin-small-left">
                        Yes
                    </span>
                </label>
            </div>
            <div class="ap-inline ap-margin-small-top ap-margin-left">
                <label for="organ-donor-no">
                    <input class="ap-checkbox" id="organ-donor-no" type="radio"
                        :value="'NO'"
                        v-model="form.organ_donor">
                    <span class="ap-margin-small-left">
                        No
                    </span>
                </label>
            </div>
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
