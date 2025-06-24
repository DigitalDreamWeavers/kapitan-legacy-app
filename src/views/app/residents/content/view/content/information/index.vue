<template>
    <div class="ap-animate ap-animate-fade-in ap-padding-small">
        <ap-grid :gutter="'small'">
            <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            FIRST NAME:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-text-bold ap-margin-remove"
                            v-if="!isLoading('show')">
                            {{resident.first_name}}
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            MIDDLE NAME:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-text-bold ap-margin-remove"
                            v-if="!isLoading('show')">
                            {{resident.middle_name}}
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            LAST NAME:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-text-bold ap-margin-remove"
                            v-if="!isLoading('show')">
                            {{resident.last_name}}
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            GENDER:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-text-bold ap-margin-remove"
                            v-if="!isLoading('show')">
                            {{resident.gender.name}}
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            DATE OF BIRTH:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-text-bold ap-margin-remove"
                            v-if="!isLoading('show')">
                            {{dateOfBirth}}
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            PUROK
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span class="ap-text-bold" v-if="resident.purok">
                                {{resident.purok.name}}
                            </span>
                            <span class="ap-text-italic" v-else>
                                NOT INDICATED
                            </span>
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            STREET
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class=" ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span class="ap-text-bold" v-if="resident.street">
                                {{resident.street.name}}
                            </span>
                            <span class="ap-text-italic" v-else>
                                NOT INDICATED
                            </span>
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            EXACT ADDRESS
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span class="ap-text-bold"  v-if="resident.address">
                                {{resident.address.toUpperCase()}}
                            </span>
                            <span class="ap-text-italic" v-else>
                                NOT INDICATED
                            </span>
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            RESIDENT TYPE
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span class="ap-text-bold"  v-if="resident.resident_type">
                                {{resident.resident_type.toUpperCase()}}
                            </span>
                            <span class="ap-text-italic" v-else>
                                NOT INDICATED
                            </span>
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            CIVIL STATUS:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span class="ap-text-bold"  v-if="resident.civil_status">
                                {{resident.civil_status.name}}
                            </span>
                            <span class="ap-text-italic" v-else>
                                NOT INDICATED
                            </span>
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            HEAD OF HOUSEHOLD:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span class="ap-text-bold">
                                {{ resident.is_household ? 'YES':'NO'}}
                            </span>
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            CONTACT NO:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span class="ap-text-bold" 
                                v-if="resident.contact_no">
                                {{resident.contact_no}}
                            </span>
                            <span class="ap-text-italic"
                                v-else>
                                NOT INDICATED
                            </span>
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            E-MAIL
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span class="ap-text-bold" 
                                v-if="resident.email">
                                {{resident.email}}
                            </span>
                            <span class="ap-text-italic"
                                v-else>
                                NOT INDICATED
                            </span>
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <p class="ap-text-bold ap-text-primary ap-margin-medium-top">
                    EDUCATIONAL ATTAINMENT
                </p>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            ELEMENTARY (PRIMARY)
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <div v-if="!isLoading('show')">
                            <p v-if="resident.primary_school"
                                class="ap-text-bold">
                                {{resident.primary_school}} ({{resident.primary_year_graduated}})
                            </p>
                            <p class="ap-text-italic"
                                v-else>
                                NOT INDICATED
                            </p>
                        </div>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            HIGH SCHOOL (SECONDARY)
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <div v-if="!isLoading('show')">
                            <p v-if="resident.secondary_school"
                                class="ap-text-bold">
                                {{resident.secondary_school}} ({{resident.secondary_year_graduated}})
                                <span v-if="resident.secondary_course">
                                    <br />{{resident.secondary_course}}
                                </span>
                            </p>
                            <p class="ap-text-italic"
                                v-else>
                                NOT INDICATED
                            </p>
                        </div>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            COLLEGE (TERTIARY)
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <div v-if="!isLoading('show')">
                            <p v-if="resident.tertiary_school"
                                class="ap-text-bold">
                                {{resident.tertiary_school}} ({{resident.tertiary_year_graduated}})
                                <span v-if="resident.tertiary_course">
                                    <br />{{resident.tertiary_course}}
                                </span>
                            </p>
                            <p class="ap-text-italic"
                                v-else>
                                NOT INDICATED
                            </p>
                        </div>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            OTHERS
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <div v-if="!isLoading('show')">
                            <p v-if="resident.other_school"
                                class="ap-text-bold">
                                {{resident.other_school}} ({{resident.other_year_graduated}})
                                <span v-if="resident.other_course">
                                    <br />{{resident.other_course}}
                                </span>
                            </p>
                            <p class="ap-text-italic"
                                v-else>
                                NOT INDICATED
                            </p>
                        </div>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <p class="ap-text-bold ap-text-primary ap-margin-medium-top">
                    WORK EXPERIENCES
                </p>

                <div v-if="!isLoading('show')">
                    <ul class="ap-list ap-list-divider"
                        v-if="resident.work_experiences.length">
                        <li v-for="(work, index) in resident.work_experiences"
                            :key="index">
                            <div>
                                <ap-grid :gutter="'small'">
                                    <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                                        <p class="ap-text-bold ap-margin-remove">
                                            <span v-if="work.position">
                                                {{ work.position }}
                                            </span>
                                            <span v-else
                                                class="ap-text-italic">
                                                Not indicated
                                            </span>
                                        </p>
                                        <small class="ap-text-bold">
                                            <span v-if="work.company">
                                                {{ work.company }}
                                            </span>
                                            <span v-else
                                                class="ap-text-italic">
                                                Not indicated
                                            </span>
                                        </small>
                                    </div>
                                    <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l ap-text-right@m">
                                        <p class="ap-text-bold">
                                            <span v-if="work.start_date">
                                                {{ workDate(work.start_date) }}
                                            </span>
                                            <span v-else
                                                class="ap-text-italic">
                                                Not indicated
                                            </span>
                                            ~ <br />
                                            <span v-if="work.end_date">
                                                {{ workDate(work.end_date) }}
                                            </span>
                                            <span v-else
                                                class="ap-text-italic">
                                                Not indicated
                                            </span>
                                        </p>
                                    </div>
                                </ap-grid>

                                <div v-if="work.job_description"
                                    class="ap-margin-small-top">
                                    <div v-html="work.job_description" style="white-space: pre;"></div>
                                </div>
                                <p class="ap-text-italic"
                                    v-else>
                                    No job description
                                </p>
                            </div>
                        </li>
                    </ul>
                    <p class="ap-text-bold ap-text-italic"
                        v-else>
                        No work experience yet
                    </p>
                    
                </div>
                <div v-else>
                    <ap-placeholder
                        :size="'small'"
                        :width="'medium'" />
                    <ap-placeholder
                        class="ap-margin-xsmall-top"
                        :size="'small'"
                        :width="'medium'" />
                    <ap-placeholder
                    class="ap-margin-xsmall-top"
                        :size="'small'"
                        :width="'medium'" />
                </div>

                <p class="ap-text-bold ap-text-primary ap-margin-top">
                    IN CASE OF EMERGENCY
                </p>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            NAME
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span class="ap-text-bold" 
                                v-if="resident.emergency_contact_name">
                                {{resident.emergency_contact_name}}
                            </span>
                            <span class="ap-text-italic"
                                v-else>
                                NOT INDICATED
                            </span>
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            CONTACT NO.
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span class="ap-text-bold" 
                                v-if="resident.emergency_contact_no">
                                {{resident.emergency_contact_no}}
                            </span>
                            <span class="ap-text-italic"
                                v-else>
                                NOT INDICATED
                            </span>
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            ADDRESS
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span class="ap-text-bold" 
                                v-if="resident.emergency_contact_address">
                                {{resident.emergency_contact_address}}
                            </span>
                            <span class="ap-text-italic"
                                v-else>
                                NOT INDICATED
                            </span>
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <div class="ap-margin-top"
                    v-if="!isLoading('show') && resident.other_barangay_record.length">
                    <p class="ap-text-bold ap-text-primary">
                        OTHER BARANGAY RECORDS
                    </p>

                    <div v-for="(record, index) in resident.other_barangay_record"
                        :key="index">
                        <p class="ap-margin-remove-bottom">
                            <i class="bx bxs-info-circle ap-margin-xsmall-right ap-text-danger"></i> {{otherRecordAddress(record)}}
                        </p>
                        <small class="ap-margin-medium-left"
                            v-if="record.latest_document">
                            LAST TRANSACTION: {{latestDocumentDate(record.latest_document)}}
                        </small>
                    </div>
                </div>
            </div>
            <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">

                <p class="ap-text-bold ap-text-primary">
                    OTHER INFORMATION
                </p>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            EMPLOYMENT STATUS:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span class="ap-text-bold"  v-if="resident.work_status">
                                {{resident.work_status}}
                            </span>
                            <span class="ap-text-italic" v-else>
                                NOT INDICATED
                            </span>
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            PLACE OF BIRTH:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span class="ap-text-bold" 
                                v-if="resident.place_of_birth">
                                {{resident.place_of_birth}}
                            </span>
                            <span class="ap-text-italic"
                                v-else>
                                NOT INDICATED
                            </span>
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            PRECINCT NO. (COMELEC):
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span class="ap-text-bold" 
                                v-if="resident.precinct_no">
                                {{resident.precinct_no}}
                            </span>
                            <span class="ap-text-italic"
                                v-else>
                                NOT INDICATED
                            </span>
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            CITIZENSHIP:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span class="ap-text-bold" 
                                v-if="resident.citizenship">
                                {{resident.citizenship}}
                            </span>
                            <span class="ap-text-italic"
                                v-else>
                                NOT INDICATED
                            </span>
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            RELIGION:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span class="ap-text-bold" 
                                v-if="resident.religion">
                                {{resident.religion}}
                            </span>
                            <span class="ap-text-italic"
                                v-else>
                                NOT INDICATED
                            </span>
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            ELIGIBILITY:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span class="ap-text-bold" 
                                v-if="resident.eligibility">
                                {{resident.eligibility}}
                            </span>
                            <span class="ap-text-italic"
                                v-else>
                                NOT INDICATED
                            </span>
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            BLOOD TYPE:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">

                        <p class="ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span class="ap-text-bold" 
                                v-if="resident.blood_type">
                                {{resident.blood_type}}
                            </span>
                            <span class="ap-text-italic"
                                v-else>
                                NOT INDICATED
                            </span>
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            ORGAN DONOR:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span class="ap-text-bold" 
                                v-if="resident.organ_donor">
                                {{resident.organ_donor}}
                            </span>
                            <span class="ap-text-italic"
                                v-else>
                                NOT INDICATED
                            </span>
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <div class="ap-margin-small-top">
                    <small>
                        HEALTH HISTORY:
                    </small>

                    <div class="ap-margin-xsmall-top">
                        <div
                            v-if="!isLoading('show')"
                            style="white-space: pre;"
                            v-html="resident.health_history">
                        </div>
                        <ap-placeholder
                            v-else
                            :size="'small'" />
                    </div>
                </div>

                <div class="ap-margin-small-top">
                    <small>
                        SKILLS:
                    </small>

                    <div class="ap-margin-xsmall-top">
                        <div
                            v-if="!isLoading('show')"
                            style="white-space: pre;"
                            v-html="resident.skills">
                        </div>
                        <ap-placeholder
                            v-else
                            :size="'small'" />
                    </div>
                </div>

                <div class="ap-margin-small-top">
                    <small>
                        OTHER REMARKS:
                    </small>

                    <div class="ap-margin-xsmall-top">
                        <div
                            v-if="!isLoading('show')"
                            style="white-space: pre;"
                            v-html="resident.pending">
                        </div>
                        <ap-placeholder
                            v-else
                            :size="'small'" />
                    </div>
                </div>

                <p class="ap-text-bold ap-text-primary ap-margin-medium-top">
                    GOVERNMENT RELATED
                </p>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            GSIS/SSS NO.:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span class="ap-text-bold" 
                                v-if="resident.gsis_sss_no">
                                {{resident.gsis_sss_no}}
                            </span>
                            <span class="ap-text-italic"
                                v-else>
                                NOT INDICATED
                            </span>
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            PHILHEALTH NO.:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span class="ap-text-bold" 
                                v-if="resident.philhealth_no">
                                {{resident.philhealth_no}}
                            </span>
                            <span class="ap-text-italic"
                                v-else>
                                NOT INDICATED
                            </span>
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            PAGIBIG NO.:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span class="ap-text-bold" 
                                v-if="resident.pagibig_no">
                                {{resident.pagibig_no}}
                            </span>
                            <span class="ap-text-italic"
                                v-else>
                                NOT INDICATED
                            </span>
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            TIN NO.:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span class="ap-text-bold" 
                                v-if="resident.tin_no">
                                {{resident.tin_no}}
                            </span>
                            <span class="ap-text-italic"
                                v-else>
                                NOT INDICATED
                            </span>
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            VOTERS NO.:
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span class="ap-text-bold" 
                                v-if="resident.voters_no">
                                {{resident.voters_no}}
                            </span>
                            <span class="ap-text-italic"
                                v-else>
                                NOT INDICATED
                            </span>
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <ap-grid
                    :gutter="'small'">
                    <div class="ap-width-1-1@s ap-width-2-5@m ap-width-2-5@l">
                        <small>
                            BRGY. POSITION
                        </small>
                    </div>
                    <div class="ap-width-1-1@s ap-width-3-5@m ap-width-3-5@l">
                        <p class="ap-margin-remove"
                            v-if="!isLoading('show')">
                            <span class="ap-text-bold" 
                                v-if="resident.barangay_position">
                                {{resident.barangay_position}}
                            </span>
                            <span class="ap-text-italic"
                                v-else>
                                NOT INDICATED
                            </span>
                        </p>
                        <ap-placeholder
                            v-else
                            :size="'small'"
                            :width="'120px'" />
                    </div>
                </ap-grid>

                <div class="ap-margin-top">
                    <p class="ap-text-bold ap-text-primary">
                        LEFT & RIGHT THUMBMARKS
                    </p>

                    <ap-grid :gutter="'small'"
                        class="ap-text-center">
                        <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                            <small>
                                LEFT THUMBMARK
                            </small>
                            <div class="ap-margin-top"
                                v-if="!isLoading('show')">
                                <ap-avatar
                                    v-if="resident.left_thumbmark"
                                    :shape="'default'"
                                    :size="'xxlarge'"
                                    :label="'LEFT'"
                                    :src="resident.left_thumbmark" />
                                <div v-else>
                                    <div class="ap-avatar ap-avatar-default ap-avatar-xlarge">
                                        <div class="ap-avatar-content">
                                            <i class="bx bx-scan ap-text-primary" style="font-size: 50px;"></i>
                                        </div>
                                    </div>
                                </div>
                                <ap-button
                                    v-permit:update="'app-residents'"
                                    :color="'warning'"
                                    :size="'small'"
                                    :outline="true"
                                    @click="openModal('updateLeftThumbmark')">
                                    UPDATE
                                </ap-button>
                            </div>
                            <ap-placeholder
                                v-else
                                :type="'image'"
                                :width="'160px'"
                                :height="'160px'" />
                        </div>
                        <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                            <small>
                                RIGHT THUMBMARK
                            </small>
                            <div class="ap-margin-top"
                                v-if="!isLoading('show')">
                                <ap-avatar
                                    v-if="resident.right_thumbmark"
                                    :shape="'default'"
                                    :size="'xxlarge'"
                                    :label="'LEFT'"
                                    :src="resident.right_thumbmark" />
                                <div v-else>
                                    <div class="ap-avatar ap-avatar-default ap-avatar-xlarge">
                                        <div class="ap-avatar-content">
                                            <i class="bx bx-scan ap-text-primary" style="font-size: 50px;"></i>
                                        </div>
                                    </div>
                                </div>
                                <ap-button
                                    v-permit:update="'app-residents'"
                                    :color="'warning'"
                                    :size="'small'"
                                    :outline="true"
                                    @click="openModal('updateRightThumbmark')">
                                    UPDATE
                                </ap-button>
                            </div>
                            <ap-placeholder
                                v-else
                                :type="'image'"
                                :width="'160px'"
                                :height="'160px'" />
                        </div>
                    </ap-grid>
                </div>
            </div>
        </ap-grid>
        
        <hr class="ap-margin-medium-top ap-margin-medium-bottom">

        <attachments-component />
    </div>
</template>

<script>
import { mapGetters } from 'vuex';

import { Dater } from '@/utils';

import AttachmentsComponent from '../attachments';

export default
{
    components:
    {
        AttachmentsComponent
    },

    computed:
    {
        ...mapGetters({
            resident: 'appResident/selected',
            isLoading: 'appResident/isLoading',
        }),

        dateOfBirth()
        {
            return (Dater.format(this.resident.date_of_birth)).toUpperCase();
        },
    },

    methods:
    {
        workDate(date)
        {
            return Dater.format(date);
        },
        
        otherRecordAddress(record)
        {
            let address = 'BARANGAY ';
                address += `${record.barangay.name}, `;
                address += `${record.city.name}, `;
                address += record.city.city_code != '037107'
                    ? record.province.name
                    : '';

            return address;
        },

        latestDocumentDate(document)
        {
            return Dater.format(document.issuance_date);
        },

        openModal(name)
        {
            this.$parent.toggleModal(name, true);
        },
    },
};
</script>