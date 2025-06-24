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
                <div class="ap-margin">
                    <label class="ap-text-bold ap-form-label"
                        :class="{ 'ap-text-danger': hasError('civil_status')}">
                        Civil Status
                    </label>

                    <select
                        v-if="!isLoading('edit')"
                        class="ap-select"
                        v-model="form.civil_status"
                        :readonly="isLoading('update')">
                        <option :value="''" disabled>-- select status --</option>
                        <option :value="1">SINGLE</option>
                        <option :value="2">MARRIED</option>
                        <option :value="3">DIVORCED</option>
                        <option :value="4">SEPARATED</option>
                        <option :value="5">WIDOWED</option>
                        <option :value="6">OTHER</option>
                    </select>
                    <ap-placeholder
                        v-else
                        :size="'medium'"/>

                    <small class="ap-text-bold ap-text-danger"
                        v-if="hasError('civil_status')">
                        <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                        {{errors.civil_status[0]}}
                    </small>
                </div>
            </div>
            <div class="ap-width-1-1@s ap-width-1-3@m ap-width-1-3@l">
                <label class="ap-form-label ap-text-bold">
                    Head of household?
                </label>

                <div class="ap-inline ap-margin-small-top"
                    v-if="!isLoading('edit')">
                    <label for="is-household-yes">
                        <input class="ap-checkbox" id="is-household-yes" type="radio"
                            :value="1"
                            v-model="form.is_household">
                        <span class="ap-margin-small-left">
                            Yes
                        </span>
                    </label>
                </div>
                <div class="ap-inline ap-margin-small-top ap-margin-left"
                    v-if="!isLoading('edit')">
                    <label for="is-household-no">
                        <input class="ap-checkbox" id="is-household-no" type="radio"
                            :value="0"
                            v-model="form.is_household">
                        <span class="ap-margin-small-left">
                            No
                        </span>
                    </label>
                </div>

                <div class="ap-margin-top"
                    v-if="isLoading('edit')">
                    <ap-placeholder
                        :size="'medium'" />
                </div>
            </div>
        </ap-grid>

        <ap-grid :gutter="'small'">
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                <ap-input
                    v-if="!isLoading('edit')"
                    type="text"
                    :readonly="isLoading('update')"
                    :label="'Place of Birth'"
                    :placeholder="'ex. OLONGAPO CITY'"
                    v-model="form.place_of_birth"
                    :error="hasError('place_of_birth') ? errors.place_of_birth[0] : ''"/>
                <div v-else>
                    <label class="ap-form-label ap-text-bold">
                        Place of Birth
                    </label>
                    <ap-placeholder
                        :size="'medium'"/>
                </div>
            </div>
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                <ap-input
                    v-if="!isLoading('edit')"
                    type="text"
                    :readonly="isLoading('update')"
                    :label="'E-mail'"
                    :placeholder="'ex. juan.delacruz@email.com'"
                    v-model="form.email"
                    :error="hasError('email') ? errors.email[0] : ''"/>
                <div v-else>
                    <label class="ap-form-label ap-text-bold">
                        E-mail
                    </label>
                    <ap-placeholder
                        :size="'medium'"/>
                </div>
            </div>
        </ap-grid>

        <ap-grid :gutter="'small'">
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                <ap-input
                    v-if="!isLoading('edit')"
                    type="text"
                    :readonly="isLoading('update')"
                    :label="'Precinct No. (COMELEC)'"
                    :placeholder="'ex. 000 0000 0000 0000'"
                    v-model="form.precinct_no"
                    :error="hasError('precinct_no') ? errors.precinct_no[0] : ''"/>
                <div v-else>
                    <label class="ap-form-label ap-text-bold">
                        Precinct No. (COMELEC)
                    </label>
                    <ap-placeholder
                        :size="'medium'"/>
                </div>
            </div>
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                <ap-input
                    v-if="!isLoading('edit')"
                    type="text"
                    :readonly="isLoading('update')"
                    :label="'Citizenship'"
                    :placeholder="'ex. FILIPINO'"
                    v-model="form.citizenship"
                    :error="hasError('citizenship') ? errors.citizenship[0] : ''"/>
                <div v-else>
                    <label class="ap-form-label ap-text-bold">
                        Citizenship
                    </label>
                    <ap-placeholder
                        :size="'medium'"/>
                </div>
            </div>
        </ap-grid>

        <ap-grid :gutter="'small'">
            <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                <ap-input
                    v-if="!isLoading('edit')"
                    list="religion"
                    type="text"
                    :readonly="isLoading('update')"
                    :label="'Religion'"
                    :placeholder="'ex. ROMAN CATHOLIC'"
                    v-model="form.religion"
                    :error="hasError('religion') ? errors.religion[0] : ''"/>
                <div v-else>
                    <label class="ap-form-label ap-text-bold">
                        Religion
                    </label>
                    <ap-placeholder
                        :size="'medium'"/>
                </div>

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
                    v-if="!isLoading('edit')"
                    list="blood_type"
                    type="text"
                    :readonly="isLoading('update')"
                    :label="'Blood Type'"
                    :placeholder="'ex. O+'"
                    v-model="form.blood_type"
                    :error="hasError('blood_type') ? errors.blood_type[0] : ''"/>
                <div v-else>
                    <label class="ap-form-label ap-text-bold">
                        Blood Type
                    </label>
                    <ap-placeholder
                        :size="'medium'"/>
                </div>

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
                v-if="!isLoading('edit')"
                cols="30"
                rows="3"
                class="ap-textarea ap-textarea-message"
                placeholder="type any health history here . . ."
                v-model="form.health_history">
            </textarea>
            <ap-placeholder
                v-else
                :size="'medium'"/>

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
                v-if="!isLoading('edit')"
                cols="30"
                rows="3"
                class="ap-textarea ap-textarea-message"
                placeholder="type any skills here . . ."
                v-model="form.skills">
            </textarea>
            <ap-placeholder
                v-else
                :size="'medium'"/>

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
                v-if="!isLoading('edit')"
                cols="30"
                rows="3"
                class="ap-textarea ap-textarea-message"
                placeholder="type any other remarks here . . ."
                v-model="form.pending">
            </textarea>
            <ap-placeholder
                v-else
                :size="'medium'"/>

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

            <div v-if="!isLoading('edit')">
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
            <ap-placeholder
                v-else
                :size="'medium'"/>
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
            form: 'appResident/editForm',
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
