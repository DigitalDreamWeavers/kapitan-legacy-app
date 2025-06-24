<template>
    <div class="ap-margin-small-top">
        <label class="ap-form-label ap-text-bold">
            Available Templates
        </label>
        <select class="ap-select"
            v-if="!templatesLoading"
            @change="selectTemplate"
            v-model="selectedTemplateCode">
            <option :value="''" disabled>-- select template --</option>
            <option
                v-for="(item, index) in templates"
                :key="index"
                :value="item.slug.code">
                {{item.name}} ({{item.constituent_type.name}})
            </option>
        </select>
        <ap-placeholder
            v-else
            :size="'medium'"/>

        <div class="ap-margin-small-top">
            <small class="ap-text-bold ap-text-danger"
                v-if="hasError('templateCode')">
                <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                {{errors.templateCode[0]}}
            </small>
        </div>
    </div>
</template>

<script>
import { mapGetters } from 'vuex';

import Http from '@/services';

import { Form, Dater } from '@/utils';

export default
{
    data()
    {
        return {
            selectedTemplateCode: '',
            templates: [],
            templatesLoading: false,
        };
    },

    created()
    {
        this.initialize();
        
        this.loadTemplates();
    },

    computed:
    {
        ...mapGetters({
            isLoading: 'appDocument/isLoading',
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

        form()
        {
            return this.$parent.$parent.$data.form;
        },

        barangay()
        {
            return this.$parent.$parent.$data.barangay;
        },

        constituent()
        {
            return this.$parent.$parent.$data.constituent;
        }
    },

    methods:
    {
        async loadTemplates()
        {
            this.templatesLoading = true;

            let url = `/document/barangay/${this.barangay.slug.code}/templates`;

            if (this.$route.query.constituentType)
                url += `?filter[constituentTypeId]=${this.$route.query.constituentType}`;

            const response = await Http.get(url);

            this.templatesLoading = false;

            if (response.status == 200)
            {
                this.templates = response.data.data;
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

        selectTemplate(event)
        {
            this.errors = {};

            let code = event.target.value;

            let template = this.templates.find(row => row.slug.code == code);

            this.$parent.$parent.$data.template = template;

            this.form.templateCode = template.slug.code;
            this.form.view = template.view;
            this.form.content = template.content;
            this.form.options = template.options;
            this.form.inputs = template.inputs;
            this.form.approvals = template.approvals;

            if (this.form.constituent_type_id == 2)
            {
                this.form.content.res_cert_no = this.constituent.code;
            }

            this.form.content.barangay_id = this.barangay.code;
            this.form.content.issuance_date = Dater.rawToday();

            if (this.form.options.with_expiration_date)
            {
                if (this.form.options.expiration_date.default == 'months')
                {
                    this.form.content.expiration_date = Dater.addDays(
                        this.form.options.expiration_date.months * 30,
                        Dater.rawToday()
                    );
                }
                else if (this.form.options.expiration_date.default == 'specific')
                {
                    this.form.content.expiration_date = this.form.options.expiration_date.specific;
                }
                else
                {
                    this.form.content.expiration_date = Dater.addDays(
                        30,
                        Dater.rawToday()
                    );
                }
            }
        },

        initialize()
        {
            if (this.$route.query.template)
            {
                this.selectedTemplateCode = this.$route.query.template;
            }
            
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },
    },

    watch:
    {
        'form.constituent_type_id'(newVal, oldVal)
        {
            if (newVal != oldVal) this.loadTemplates();
        }
    },
};
</script>
