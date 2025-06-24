<template>
    <div class="ap-margin-auto ap-width-xxlarge ap-margin-top">
        <div class="card card-body ap-padding border-top border-primary border-0 border-4">
            
            <header-component />

            <div class="ap-margin-top ap-form-stacked">

                <div class="accordion" id="form-accordion">

                    <div class="accordion-item">
                        <h2 class="accordion-header" id="form-word-phrase-inputs">
                            <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapse-form-word-phrase-inputs" aria-expanded="true" aria-controls="collapse-form-word-phrase-inputs">

                                <span>
                                    <i class="lni lni-empty-file ap-margin-right"></i> WORD/PHRASE INPUTS
                                </span>

                            </button>
                        </h2>
                        <div id="collapse-form-word-phrase-inputs" class="accordion-collapse collapse show" aria-labelledby="form-word-phrase-inputs" data-bs-parent="#form-accordion" style="">
                            <div class="accordion-body">
                                <inputs-component
                                    v-if="!templateLoading" />
                                <div v-else
                                    class="ap-text-center ap-margin-top">

                                    <ap-loader
                                        :size="'large'" />
                                    <p class="ap-text-italic">
                                        Loading inputs...
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="accordion-item">
                        <h2 class="accordion-header" id="form-table-inputs">
                            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse-form-table-inputs" aria-expanded="false" aria-controls="collapse-form-table-inputs">

                                <span>
                                    <i class="lni lni-empty-file ap-margin-right"></i> TABLE INPUTS
                                </span>

                            </button>
                        </h2>
                        <div id="collapse-form-table-inputs" class="accordion-collapse collapse" aria-labelledby="form-table-inputs" data-bs-parent="#form-accordion" style="">
                            <div class="accordion-body">
                                <tables-component
                                    v-if="!templateLoading" />
                                <div v-else
                                    class="ap-text-center ap-margin-top">

                                    <ap-loader
                                        :size="'large'" />
                                    <p class="ap-text-italic">
                                        Loading tables...
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="accordion-item">
                        <h2 class="accordion-header" id="form-compose-content">
                            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse-form-compose-content" aria-expanded="false" aria-controls="collapse-form-compose-content">

                                <span>
                                    <i class="lni lni-empty-file ap-margin-right"></i> COMPOSE DOCUMENT
                                </span>

                            </button>
                        </h2>
                        <div id="collapse-form-compose-content" class="accordion-collapse collapse" aria-labelledby="form-compose-content" data-bs-parent="#form-accordion" style="">
                            <div class="accordion-body">
                                <content-component
                                    v-if="!templateLoading" />
                                <div v-else
                                    class="ap-text-center ap-margin-top">

                                    <ap-loader
                                        :size="'large'" />
                                    <p class="ap-text-italic">
                                        Loading content...
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="accordion-item">
                        <h2 class="accordion-header" id="form-committees">
                            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse-form-committees" aria-expanded="false" aria-controls="collapse-form-committees">

                                <span>
                                    <i class="lni lni-empty-file ap-margin-right"></i> PRESIDING OFFICERS
                                </span>

                            </button>
                        </h2>
                        <div id="collapse-form-committees" class="accordion-collapse collapse" aria-labelledby="form-committees" data-bs-parent="#form-accordion" style="">
                            <div class="accordion-body">
                                <committees-component
                                    v-if="!templateLoading" />
                                <div v-else
                                    class="ap-text-center ap-margin-top">

                                    <ap-loader
                                        :size="'large'" />
                                    <p class="ap-text-italic">
                                        Loading committees...
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="accordion-item">
                        <h2 class="accordion-header" id="form-view">
                            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse-form-view" aria-expanded="false" aria-controls="collapse-form-view">

                                <span>
                                    <i class="lni lni-empty-file ap-margin-right"></i> DOCUMENT FILE
                                </span>

                            </button>
                        </h2>
                        <div id="collapse-form-view" class="accordion-collapse collapse" aria-labelledby="form-view" data-bs-parent="#form-accordion" style="">
                            <div class="accordion-body">
                                <view-component
                                    v-if="!templateLoading" />
                                <div v-else
                                    class="ap-text-center ap-margin-top">

                                    <ap-loader
                                        :size="'large'" />
                                    <p class="ap-text-italic">
                                        Loading view...
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="ap-margin-top ap-text-right">
                <router-link
                    v-if="!submitLoading && !downloadLoading"
                    class="ap-button ap-button-default ap-button-full-rounded ap-margin-small-right"
                    :to="`/cases/${$route.params.code}`">
                    Cancel
                </router-link>
                <ap-button
                    type="button"
                    :color="'primary'"
                    :rounded="true"
                    :loading="submitLoading"
                    @click="submit()">
                    Submit
                </ap-button>
            </div>
        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import { Form, Toast, Dater } from '@/utils';

import Http from '@/services';

import HeaderComponent from './content/header';
import InputsComponent from './content/inputs';
import TablesComponent from './content/tables';
import ContentComponent from './content/content';
import CommitteesComponent from './content/committees';
import ViewComponent from './content/view';

export default
{
    name: 'Document',

    components:
    {
        HeaderComponent,
        InputsComponent,
        TablesComponent,
        ContentComponent,
        CommitteesComponent,
        ViewComponent,
    },

    data()
    {
        return {
            errors: {},

            template: {},
            templateLoading: false,

            brgyCase: {},
            brgyCaseLoading: false,

            submitLoading: false,
            downloadLoading: false,

            form:
            {
                case_level: '',
                name: '',
                view:
                {
                    index: 'default',
                    header: 'default.header',
                    content: 'default.content',
                    footer: 'default.footer',
                },
                content:
                {
                    title: '',
                    subtitle: '',
                    body: ''
                },
                options:
                {
                    show_case_full_header: 1,
                    show_punong_barangay: 1,
                    show_barangay_secretary: 1,
                    show_lupon_chairman: 1,
                    show_lupon_secretary: 1,
                    show_pangkat_chairman: 1,
                    show_pangkat_secretary: 1,
                    show_pangkat_member: 1,
                    show_warrant_officer: 1,
                },
                inputs: [],
                tables: [],
                committees:
                {
                    punong_barangay_name: '',
                    punong_barangay_position: 'PUNONG BARANGAY',
                    barangay_secretary_name: '',
                    barangay_secretary_position: 'BARANGAY SECRETARY',
                    lupon_chairman_name: '',
                    lupon_chairman_position: 'LUPON CHAIRMAN',
                    lupon_secretary_name: '',
                    lupon_secretary_position: 'LUPON SECRETARY',
                    pangkat_chairman_name: '',
                    pangkat_chairman_position: 'PANGKAT CHAIRMAN',
                    pangkat_secretary_name: '',
                    pangkat_secretary_position: 'PANGKAT SECRETARY',
                    pangkat_member_name: '',
                    pangkat_member_position: 'PANGKAT MEMBER',
                    warrant_officer_name: '',
                    warrant_officer_position: 'WARRANT OFFICER',
                },
                
            },
        };
    },

    async created()
    {
        window.scrollTo(0,0);
        
        this.loadCase();

        this.loadTemplate();
    },

    computed:
    {
        ...mapGetters({
            isLoading: 'appCase/isLoading',
        }),
    },

    methods:
    {
        ...mapActions({
            loadPrerequisite: 'appCase/loadPrerequisite',
        }),

        async submit()
        {
            this.errors = {};

            this.submitLoading = true;
            
            const response = await Http.post(
                `/case/${this.$route.params.code}/document`,
                this.form,
            );

            if (response.status === 201)
            {
                await this.download(response.data);
            }
            else if (response.status === 422)
            {
                this.errors = response.data.errors;

                Toast.error({
                    message: 'Kindly double check your form.'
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

        async download(caseDocument)
        {
            const response = await Http.get(`/case/${this.$route.params.code}/document/${caseDocument.id}/print`);

            this.submitLoading = false;

            if (response.status == 200)
            {
                Toast.success({
                    message: 'Case document has been created.'
                });

                window.open(response.data.path, '_blank').focus();

                this.$router.push(`/cases/${this.$route.params.code}`);
            }
        },

        async loadTemplate()
        {
            if (!this.$route.query.template) return false;

            this.templateLoading = true;

            const response = await Http.get(`/case/${this.$route.params.code}/template/${this.$route.query.template}`);

            this.templateLoading = false;

            if (response.status == 200)
            {   
                this.template = response.data;

                this.form.case_level = response.data.case_level;
                this.form.name = response.data.name;
                this.form.view = response.data.view;
                this.form.content = response.data.content;
                this.form.options = response.data.options;
                this.form.inputs = response.data.inputs;
                this.form.tables = response.data.tables;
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
                let message = 'Barangay not found. Please try again.';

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

        async loadCase()
        {
            if (!this.$route.params.code) return false;

            this.brgyCaseLoading = true;

            const response = await Http.get(`/case/${this.$route.params.code}/document`);

            this.brgyCaseLoading = false;

            if (response.status == 200)
            {   
                this.brgyCase = response.data;

                this.form.committees.punong_barangay_name = response.data.punong_barangay_name,
                this.form.committees.punong_barangay_position = response.data.punong_barangay_position,
                this.form.committees.barangay_secretary_name = response.data.barangay_secretary_name,
                this.form.committees.barangay_secretary_position = response.data.barangay_secretary_position,
                this.form.committees.lupon_chairman_name = response.data.lupon_chairman_name,
                this.form.committees.lupon_chairman_position = response.data.lupon_chairman_position,
                this.form.committees.lupon_secretary_name = response.data.lupon_secretary_name,
                this.form.committees.lupon_secretary_position = response.data.lupon_secretary_position,
                this.form.committees.pangkat_chairman_name = response.data.pangkat_chairman_name,
                this.form.committees.pangkat_chairman_position = response.data.pangkat_chairman_position,
                this.form.committees.pangkat_secretary_name = response.data.pangkat_secretary_name,
                this.form.committees.pangkat_secretary_position = response.data.pangkat_secretary_position,
                this.form.committees.pangkat_member_name = response.data.pangkat_member_name,
                this.form.committees.pangkat_member_position = response.data.pangkat_member_position,
                this.form.committees.warrant_officer_name = response.data.warrant_officer_name,
                this.form.committees.warrant_officer_position = response.data.warrant_officer_position,

                this.loadOfficers();

                this.loadOfficials();

                this.loadMembers();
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
                let message = 'Barangay not found. Please try again.';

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

        async loadOfficials()
        {
            this.loadPrerequisite({
                url: `/case/officials/${this.brgyCase.barangay.slug.code}`,
                action: 'officials'
            });
        },

        async loadMembers()
        {
            this.loadPrerequisite({
                url: `/case/case-members/${this.brgyCase.barangay.slug.code}`,
                action: 'members'
            });
        },

        async loadOfficers()
        {
            this.loadPrerequisite({
                url: `/case/case-officers/${this.brgyCase.barangay.slug.code}`,
                action: 'officers'
            });
        },

        initialize()
        {
            
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },
    },
}
</script>
